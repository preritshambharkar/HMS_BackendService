import React, { useState } from 'react'
import {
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
import { DatePickerInput } from "@mantine/dates";
import { bloodGroups } from '../../data/Data';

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
    IconBuildingHospital,
    IconBriefcase,
    IconCurrencyRupee,
} from "@tabler/icons-react";

const DoctorProfilePage = () => {

    type DoctorProfile = {
        userId: string;
        name: string;
        phone: string;
        email: string;
        dateOfBirth: string;
        roles: string;
        address: string;
        aadharNo: string;
        specialization: string;
        department: string;
        licenseNo: string;
        totalExp: string;
        consultancyFee: number;
        bloodGroup: string | null;
        allergies: string[];
        chronicalDisease: string[];
    };

    const initialDoctor: DoctorProfile = {
        "userId": "550e8400-e29b-41d4-a716-446655440000",
        "name": "Dr. Aarav Sharma",
        "phone": "+91-9876543210",
        "email": "aarav.sharma@example.com",
        "dateOfBirth": "1988-05-14",
        "roles": "DOCTOR_ROLES",
        "address": "123 Civil Lines, Raipur, Chhattisgarh, 492001",
        "aadharNo": "123456789012",
        "specialization": "Cardiology",
        "department": "Cardiology",
        "licenseNo": "CGMC-12345",
        "totalExp": "10 years",
        "consultancyFee": 1000.0,
        "bloodGroup": null,
        "allergies": [],
        "chronicalDisease": []
    };
    const [editInfo, setEditInfo] = useState(true);
    const [doctor, setDoctor] = useState(initialDoctor);

    const [errors, setErrors] = useState<Record<string, string | null>>({});

    const handleChange = <K extends keyof DoctorProfile>(field: K, value: DoctorProfile[K]) => {
        setDoctor((prev) => ({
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

        if (!doctor.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!/^\+?[0-9][0-9\s()-]{8,18}[0-9]$/.test(doctor.phone.trim())) {
            newErrors.phone = "Enter a valid phone number";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(doctor.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!doctor.dateOfBirth) {
            newErrors.dateOfBirth = "Date of birth is required";
        }

        if (!/^[0-9]{12}$/.test(doctor.aadharNo)) {
            newErrors.aadharNo = "Enter a valid 12-digit Aadhar number";
        }

        if (!doctor.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!doctor.specialization) {
            newErrors.specialization = "Select specialization";
        }

        if (!doctor.department.trim()) {
            newErrors.department = "Department is required";
        }

        if (!doctor.licenseNo.trim()) {
            newErrors.licenseNo = "License number is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (event: { preventDefault: () => void; }) => {
        event.preventDefault();

        if (!validateForm()) return;

        const updatedDoctor = {
            ...doctor,
            dateOfBirth: doctor.dateOfBirth,
        };

        console.log("Updated Doctor:", updatedDoctor);

        alert("Doctor details updated successfully!");
        setEditInfo(true);
    };

    const handleReset = () => {
        setDoctor(initialDoctor);
        setErrors({});
    };

    const formatDate = (value: string) =>
        new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

    const formatBloodGroup = (value = "") => value.replace("_POSITIVE", "+").replace("_NEGATIVE", "-");
    const formatFee = (value: number) =>
        new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(value);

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
                            <h2 className='text-xl font-bold mb-2'>{doctor.name}</h2>
                            <p className='mb-1'>{doctor.email}</p>
                            <p className='mb-1'>{doctor.phone}</p>
                            <Group mt="sm" gap="xs">
                                <Badge color="teal" variant="light">
                                    {doctor.specialization}
                                </Badge>

                                <Badge color="gray" variant="light">
                                    {doctor.roles}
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
                                        <div className="space-y-4">
                                            <Title order={4}>User Details</Title>
                                            <Grid gutter="xl">
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconPhone}
                                                        label="Phone Number"
                                                        value={doctor.phone}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconMail}
                                                        label="Email Address"
                                                        value={doctor.email}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconCalendar}
                                                        label="Date of Birth"
                                                        value={formatDate(doctor.dateOfBirth)}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconMapPin}
                                                        label="Address"
                                                        value={doctor.address}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconId}
                                                        label="Aadhar Number"
                                                        value={`XXXX-XXXX-${doctor.aadharNo.slice(-4)}`}
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </div>
                                        <Divider my="xl" />
                                        <div className="space-y-4">
                                            <Title order={4}>Professional Information</Title>
                                            <Grid gutter="xl">
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconHeartbeat}
                                                        label="Specialization"
                                                        value={doctor.specialization}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconBuildingHospital}
                                                        label="Department"
                                                        value={doctor.department}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconId}
                                                        label="License Number"
                                                        value={doctor.licenseNo}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconBriefcase}
                                                        label="Total Experience"
                                                        value={doctor.totalExp}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconCurrencyRupee}
                                                        label="Consultancy Fee"
                                                        value={formatFee(doctor.consultancyFee)}
                                                    />
                                                </Grid.Col>
                                            </Grid>
                                        </div>
                                        <Divider my="xl" />
                                        <div className="space-y-4">
                                            <Title order={4}>Additional Information</Title>
                                            <Grid gutter="xl">
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconDroplet}
                                                        label="Blood Group"
                                                        value={doctor.bloodGroup ? formatBloodGroup(doctor.bloodGroup) : ""}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconAlertCircle}
                                                        label="Allergies"
                                                        value={doctor.allergies.join(", ")}
                                                    />
                                                </Grid.Col>
                                                <Grid.Col span={{ base: 12, sm: 6 }}>
                                                    <InfoItem
                                                        icon={IconHeartbeat}
                                                        label="Chronic Disease"
                                                        value={doctor.chronicalDisease.join(", ")}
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
                                                <Title order={2}>Edit Doctor Profile</Title>
                                                <Text size="sm" c="dimmed" mt={5}>
                                                    Update your personal and professional information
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
                                                                    value={doctor.name}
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
                                                                    value={doctor.phone}
                                                                    maxLength={20}
                                                                    onChange={(e) =>
                                                                        handleChange("phone", e.currentTarget.value)
                                                                    }
                                                                    error={errors.phone}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Email Address"
                                                                    placeholder="Enter email address"
                                                                    leftSection={<IconMail size={16} />}
                                                                    value={doctor.email}
                                                                    onChange={(e) =>
                                                                        handleChange("email", e.currentTarget.value)
                                                                    }
                                                                    error={errors.email}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <DatePickerInput
                                                                    label="Date of Birth"
                                                                    placeholder="Select date of birth"
                                                                    leftSection={<IconCalendar size={16} />}
                                                                    value={
                                                                        doctor.dateOfBirth
                                                                            ? new Date(doctor.dateOfBirth + "T00:00:00")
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
                                                                    value={doctor.aadharNo}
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
                                                                    value={doctor.address}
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

                                                    {/* Professional Information */}
                                                    <div>
                                                        <Group gap="xs" mb="md">
                                                            <IconBuildingHospital size={20} className="text-teal-600" />
                                                            <Title order={4}>Professional Information</Title>
                                                        </Group>

                                                        <Grid gutter="md">

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Specialization"
                                                                    placeholder="Enter specialization"
                                                                    leftSection={<IconHeartbeat size={16} />}
                                                                    value={doctor.specialization}
                                                                    onChange={(e) =>
                                                                        handleChange("specialization", e.currentTarget.value)
                                                                    }
                                                                    error={errors.specialization}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Department"
                                                                    placeholder="Enter department"
                                                                    leftSection={<IconBuildingHospital size={16} />}
                                                                    value={doctor.department}
                                                                    onChange={(e) =>
                                                                        handleChange("department", e.currentTarget.value)
                                                                    }
                                                                    error={errors.department}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="License Number"
                                                                    placeholder="Enter license number"
                                                                    leftSection={<IconId size={16} />}
                                                                    value={doctor.licenseNo}
                                                                    onChange={(e) =>
                                                                        handleChange("licenseNo", e.currentTarget.value)
                                                                    }
                                                                    error={errors.licenseNo}
                                                                    required
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Total Experience"
                                                                    placeholder="e.g. 10 years"
                                                                    leftSection={<IconBriefcase size={16} />}
                                                                    value={doctor.totalExp}
                                                                    onChange={(e) =>
                                                                        handleChange("totalExp", e.currentTarget.value)
                                                                    }
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <TextInput
                                                                    label="Consultancy Fee (INR)"
                                                                    placeholder="Enter consultancy fee"
                                                                    type="number"
                                                                    min={0}
                                                                    leftSection={<IconCurrencyRupee size={16} />}
                                                                    value={doctor.consultancyFee}
                                                                    onChange={(e) =>
                                                                        handleChange("consultancyFee", Number(e.currentTarget.value))
                                                                    }
                                                                />
                                                            </Grid.Col>

                                                        </Grid>
                                                    </div>

                                                    <Divider />

                                                    {/* Additional Information */}
                                                    <div>
                                                        <Group gap="xs" mb="md">
                                                            <IconHeartbeat size={20} className="text-teal-600" />
                                                            <Title order={4}>Additional Information</Title>
                                                        </Group>

                                                        <Grid gutter="md">

                                                            <Grid.Col span={{ base: 12, sm: 6 }}>
                                                                <Select
                                                                    label="Blood Group"
                                                                    placeholder="Select blood group"
                                                                    leftSection={<IconDroplet size={16} />}
                                                                    data={bloodGroups}
                                                                    value={doctor.bloodGroup}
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
                                                                    value={doctor.allergies}
                                                                    onChange={(value) =>
                                                                        handleChange("allergies", value)
                                                                    }
                                                                />
                                                            </Grid.Col>

                                                            <Grid.Col span={12}>
                                                                <TagsInput
                                                                    label="Chronic Disease"
                                                                    placeholder="Enter chronic disease details"
                                                                    value={doctor.chronicalDisease}
                                                                    onChange={(value) =>
                                                                        handleChange("chronicalDisease", value)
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
                                                            Update Doctor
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

export default DoctorProfilePage;