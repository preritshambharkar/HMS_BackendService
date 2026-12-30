import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux';
import {
    Avatar,
    Badge,
    Card,
    Divider,
    Grid,
    Group,
    Text,
    Title,
    Button,
    Stack,
    TextInput,
    Textarea,
    Select,
    TagsInput,
} from "@mantine/core";
import { DateInput, DatePickerInput } from "@mantine/dates";
import { bloodGroups } from '../../data/Data';
import { getPatientProfileDetails, updatePatientProfileDetails } from "../../services/PatientProfileService";
import {
    IconUser,
    IconPhone,
    IconMail,
    IconMapPin,
    IconCalendar,
    IconDroplet,
    IconId,
    IconHeartbeat,
    IconAlertCircle,
    IconEdit,
    IconDeviceFloppy,
    IconX,
} from "@tabler/icons-react";
import { errorNotification, successNotification } from '../../utility/NotificationUtil';

const PatientProfilePage = () => {

    const initialPatient = {
        userId: "8a12f9d0-91c2-4b10-a8f1-23d01e8f21c",
        name: "Prerit Shambharkar",
        phone: "9876543210",
        email: "preritshambharkar1999@gmail.com",
        dateOfBirth: "1999-11-06",
        roles: "ROLE_ADMIN",
        address: "Janta colony, Gudhiyari, Raipur, Chhattisgarh.",
        aadharNo: "7470822121",
        bloodGroup: "O_POSITIVE",
        allergies: ["Penicillin", "Suger"],
        chronicalDisease: ["None"],
    };
    const user = useSelector((state: any) => state.user);
    const [editInfo, setEditInfo] = useState(true);
    const [patient, setPatient] = useState<any>(initialPatient);
    const [oldDetails, setOldDetails] = useState<any>(initialPatient);
    useEffect(() =>{
        getPatientProfileDetails(user.profileId)
            .then((data) => {
                setPatient(data);
                setOldDetails(data);
            })
            .catch((error: any) => {throw error});
    },[]);

    const [errors, setErrors] = useState<Record<string, string | null>>({});

    const handleChange = (field: string, value: string | string[] | null) => {
        setPatient((prev: any) => ({
            ...prev,
            [field]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [field]: null,
        }));
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!patient.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!/^[0-9]{10}$/.test(patient.phone)) {
            newErrors.phone = "Enter a valid 10-digit phone number";
        }

        if (!patient.dateOfBirth) {
            newErrors.dateOfBirth = "Date of birth is required";
        }

        if (!/^[0-9]{12}$/.test(patient.aadharNo)) {
            newErrors.aadharNo = "Enter a valid 12-digit Aadhar number";
        }

        if (!patient.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!patient.bloodGroup) {
            newErrors.bloodGroup = "Select blood group";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event: { preventDefault: () => void; }) => {
        event.preventDefault();
        // if (!validateForm()) return;
        // const updatedPatient = {
        //     ...patient,
        //     dateOfBirth: patient.dateOfBirth,
        //     aadharNo: patient.aadharNo,
        //     address: patient.address,
        //     bloodGroup: patient.bloodGroup,
        // };
        // console.log("Updated Patient:", updatedPatient);
        // updatePatientProfileDetails(updatedPatient)
        //     .then()
        //     .catch((error) => {
        //         console.log('error is ' + error);
        //         errorNotification(error.response.data.errorMessage)});
        //         setPatient(patient);

        const userDetails = JSON.parse(localStorage.getItem('userDetails') ?? '{}');
        console.log("patient = "+ JSON.stringify(patient));
        const updatedPatient = {
            patientId: userDetails.profileId,
            name: oldDetails.name,
            phone: oldDetails.phone,
            email: oldDetails.email,
            dateOfBirth: patient.dateOfBirth,
            address: patient.address,
            aadharNo: patient.aadharNo,
            bloodGroup: patient.bloodGroup,
        };

        try {
            const savedPatient = await updatePatientProfileDetails(updatedPatient);
            setPatient({
                ...savedPatient
            });
            successNotification("Patient details updated successfully.");
            setEditInfo(true);
        } catch (error: any) {
            errorNotification(
                error?.response?.data?.errorMessage ?? error?.message ?? "Unable to update patient details."
            );
        }
        setEditInfo(true);
    };

    const handleReset = () => {
        setPatient(initialPatient);
        setErrors({});
    };

    const formatDate = (value: string) =>
        new Date(value).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

    const formatBloodGroup = (value = "") => value.replace("_POSITIVE", "+").replace("_NEGATIVE", "-");

    function InfoItem({
        icon: Icon,
        label,
        value,
    }: {
        icon: React.ComponentType<{ size?: number }>;
        label: string;
        value: string;
    }) {
        return (
            <div className="flex items-start gap-3">
                <div className="rounded-lg bg-gray-100 p-2 text-gray-600">
                    <Icon size={18} />
                </div>

                <div className="min-w-0">
                    <Text size="xs" c="dimmed">
                        {label}
                    </Text>

                    <Text fw={500} size="sm" className="break-words">
                        {value || "N/A"}
                    </Text>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className='p-2'>
                <div className='bg-gray-800 p-5 rounded-lg overflow-auto h-screen scrollbar-none'>
                    <h1 className='text-4xl font-bold mb-8'>Profile Summary</h1>
                    <div className='flex items-center gap-12 cursor-pointer'>
                        <img src="https://img.magnific.com/premium-photo/photorealistic-eye-catching-hyper-realistic-best-quality-image-white-background-generated-by-pikaso_643360-507118.jpg?semt=ais_hybrid&w=740&q=80" className="mx-auto block h-40 rounded-full sm:mx-0 sm:shrink-0" />
                        <div className='text-white'>
                            <h2 className='text-xl font-bold mb-2'>{user?.username}</h2>
                            <p className='mb-1'>{user?.email}</p>
                            <p className='mb-1'>{user?.phone}</p>
                            <Group mt="sm" gap="xs">
                                <Badge color="teal" variant="light">
                                    {formatBloodGroup(patient.bloodGroup??'-')}
                                </Badge>

                                <Badge color="gray" variant="light">
                                    {patient.roles?.replace("ROLE_", "")}
                                </Badge>
                            </Group>
                        </div>
                    </div>
                    <Divider my="xl" ></Divider>
                    <div>
                        <div>
                            <div className='flex justify-between items-center mb-4'>
                                <h1 className='text-2xl font-bold'>Profile Information</h1>
                                {editInfo ?
                                    <Button className='active:scale-90' variant="filled" color="grape" onClick={() => setEditInfo(false)} leftSection={<IconEdit />}>
                                        Edit Profile
                                    </Button> : null}

                            </div>
                            {editInfo ?
                                <div className="min-h-screen p-4 sm:p-6">
                                    <div className="mx-auto max-w-4xl">
                                        {/* Personal Information */}
                                        <div className="space-y-4">
                                            <Title order={4}>User Details</Title>
                                            <Grid gutter="xl">
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconPhone}
                                                        label="Phone Number"
                                                        value={patient.phone??'-'}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconMail}
                                                        label="Email Address"
                                                        value={patient.email??'-'}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconCalendar}
                                                        label="Date of Birth"
                                                        value={formatDate(patient.dateOfBirth??'-')}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconMapPin}
                                                        label="Address"
                                                        value={patient.address??'-'}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconId}
                                                        label="Aadhar Number"
                                                        value={`XXXX-XXXX-${patient.aadharNo??'-'.slice(-4)}`}
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </div>
                                        <Divider my="xl" />
                                        {/* Medical Information */}
                                        <div className="space-y-4">
                                            <Title order={4}>Medical Information</Title>
                                            <Grid gutter="xl">
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconDroplet}
                                                        label="Blood Group"
                                                        value={formatBloodGroup(patient.bloodGroup??'-')}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconAlertCircle}
                                                        label="Allergies"
                                                        value={patient.allergies?.join(", ")}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconHeartbeat}
                                                        label="Chronic Disease"
                                                        value={patient.chronicalDisease?.join(", ")}
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </div>
                                    </div>
                                </div> : <div className="min-h-screen p-4 sm:p-6">
                                    <div className="mx-auto max-w-4xl">

                                        <Card
                                            withBorder
                                            radius="lg"
                                            shadow="sm"
                                            padding="xl"
                                        >
                                            {/* Header */}
                                            <div className="mb-6">
                                                <Title order={2}>Edit Patient</Title>
                                                <Text size="sm" c="dimmed" mt={5}>
                                                    Update patient personal and medical information
                                                </Text>
                                            </div>

                                            <form onSubmit={handleSubmit}>
                                                <Stack gap="lg">

                                                    {/* Personal Information */}
                                                    <div>
                                                        <Group gap="xs" mb="md">
                                                            <IconUser size={20} className="text-teal-600" />
                                                            <Title order={4}>Personal Information</Title>
                                                        </Group>

                                                        <Grid gutter="md">

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Full Name"
                                                                    placeholder="Enter full name"
                                                                    leftSection={<IconUser size={16} />}
                                                                    value={patient.name ?? ""}
                                                                    onChange={(e) =>
                                                                        handleChange("name", e.currentTarget.value)
                                                                    }
                                                                    error={errors.name}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Phone Number"
                                                                    placeholder="Enter phone number"
                                                                    leftSection={<IconPhone size={16} />}
                                                                    value={patient.phone ?? ""}
                                                                    maxLength={10}
                                                                    onChange={(e) =>
                                                                        handleChange(
                                                                            "phone",
                                                                            e.currentTarget.value.replace(/\D/g, "")
                                                                        )
                                                                    }
                                                                    error={errors.phone}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <DatePickerInput
                                                                    label="Date of Birth"
                                                                    placeholder="Select date of birth"
                                                                    leftSection={<IconCalendar size={16} />}
                                                                    value={
                                                                        patient.dateOfBirth
                                                                            ? new Date(patient.dateOfBirth??'-' + "T00:00:00")
                                                                            : null
                                                                    }
                                                                    onChange={(value) =>
                                                                        handleChange(
                                                                            "dateOfBirth",
                                                                            value
                                                                                ? `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`
                                                                                : ""
                                                                        )
                                                                    }
                                                                    maxDate={new Date()}
                                                                    error={errors.dateOfBirth}
                                                                    valueFormat="DD MMM YYYY"
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Aadhar Number"
                                                                    placeholder="Enter 12-digit Aadhar number"
                                                                    leftSection={<IconId size={16} />}
                                                                    value={patient.aadharNo ?? ""}
                                                                    maxLength={12}
                                                                    onChange={(e) =>
                                                                        handleChange(
                                                                            "aadharNo",
                                                                            e.currentTarget.value.replace(/\D/g, "")
                                                                        )
                                                                    }
                                                                    error={errors.aadharNo}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={12}>
                                                                <Textarea
                                                                    label="Address"
                                                                    placeholder="Enter complete address"
                                                                    leftSection={<IconMapPin size={16} />}
                                                                    value={patient.address ?? ""}
                                                                    onChange={(e) =>
                                                                        handleChange("address", e.currentTarget.value)
                                                                    }
                                                                    error={errors.address}
                                                                    minRows={2}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                        </Grid>
                                                    </div>

                                                    <Divider />

                                                    {/* Medical Information */}
                                                    <div>
                                                        <Group gap="xs" mb="md">
                                                            <IconHeartbeat size={20} className="text-teal-600" />
                                                            <Title order={4}>Medical Information</Title>
                                                        </Group>

                                                        <Grid gutter="md">

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <Select
                                                                    label="Blood Group"
                                                                    placeholder="Select blood group"
                                                                    leftSection={<IconDroplet size={16} />}
                                                                    data={bloodGroups}
                                                                    value={patient.bloodGroup}
                                                                    onChange={(value) =>
                                                                        handleChange("bloodGroup", value)
                                                                    }
                                                                    error={errors.bloodGroup}
                                                                    searchable
                                                                    clearable
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TagsInput 
                                                                    label="Allergies"
                                                                    placeholder="Enter allergies"
                                                                    leftSection={<IconAlertCircle size={16} />}
                                                                    value={patient.allergies ?? []}
                                                                    onChange={(value) =>
                                                                        handleChange("allergies", value)
                                                                    }
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={12}>
                                                                <TagsInput
                                                                    label="Chronic Disease"
                                                                    placeholder="Enter chronic disease details"
                                                                    value={patient.chronicalDisease ?? []}
                                                                    onChange={(value) =>
                                                                        handleChange("chronicalDisease",value)
                                                                    }
                                                                />
                                                            </Grid.Col>

                                                        </Grid>
                                                    </div>

                                                    <Divider />

                                                    {/* Actions */}
                                                    <Group justify="flex-end" wrap="wrap">
                                                        <Button
                                                            variant="default"
                                                            leftSection={<IconX size={16} />}
                                                            onClick={handleReset}
                                                            type="button"
                                                        >
                                                            Reset
                                                        </Button>

                                                        <Button
                                                            color="teal"
                                                            leftSection={<IconDeviceFloppy size={16} />}
                                                            type="submit"
                                                        >
                                                            Update Patient
                                                        </Button>
                                                    </Group>

                                                </Stack>
                                            </form>
                                        </Card>
                                    </div>
                                </div>}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PatientProfilePage;