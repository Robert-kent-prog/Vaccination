import React, { useState } from "react";
import { Save, X } from "lucide-react";
import type { Child, Mother } from "../../types";

interface ChildRegistrationFormProps {
  mothers: Mother[];
  onSubmit: (child: Omit<Child, "id" | "childId" | "createdAt">) => void;
  onCancel: () => void;
}

const ChildRegistrationForm: React.FC<ChildRegistrationFormProps> = ({
  mothers,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",
    gender: "male" as "male" | "female",
    motherId: "",
    birthWeight: "",
    gestationalAge: "",
    medicalFlags: [] as string[],
    guardianContact: {
      name: "",
      phone: "",
      relationship: "",
    },
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.dateOfBirth)
      newErrors.dateOfBirth = "Date of birth is required";
    if (!formData.motherId) newErrors.motherId = "Mother selection is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      name: formData.name.trim(),
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      motherId: formData.motherId,
      birthWeight: formData.birthWeight
        ? parseFloat(formData.birthWeight)
        : undefined,
      gestationalAge: formData.gestationalAge
        ? parseInt(formData.gestationalAge)
        : undefined,
      medicalFlags: formData.medicalFlags.filter((flag) => flag.trim() !== ""),
      guardianContact: formData.guardianContact.name
        ? formData.guardianContact
        : undefined,
    });
  };

  const addMedicalFlag = () => {
    setFormData((prev) => ({
      ...prev,
      medicalFlags: [...prev.medicalFlags, ""],
    }));
  };

  const updateMedicalFlag = (index: number, value: string) => {
    setFormData((prev) => ({
      ...prev,
      medicalFlags: prev.medicalFlags.map((flag, i) =>
        i === index ? value : flag
      ),
    }));
  };

  const removeMedicalFlag = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      medicalFlags: prev.medicalFlags.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Register New Child
          </h2>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Child Name *
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                errors.name ? "border-red-300" : "border-gray-300"
              }`}
              placeholder="Enter child's full name"
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="dateOfBirth"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Date of Birth *
            </label>
            <input
              id="dateOfBirth"
              type="date"
              required
              value={formData.dateOfBirth}
              onChange={(e) =>
                setFormData({ ...formData, dateOfBirth: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                errors.dateOfBirth ? "border-red-300" : "border-gray-300"
              }`}
            />
            {errors.dateOfBirth && (
              <p className="text-sm text-red-600 mt-1">{errors.dateOfBirth}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="gender"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Gender *
            </label>
            <select
              id="gender"
              value={formData.gender}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  gender: e.target.value as "male" | "female",
                })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="motherId"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Mother/Parent *
            </label>
            <select
              id="motherId"
              required
              value={formData.motherId}
              onChange={(e) =>
                setFormData({ ...formData, motherId: e.target.value })
              }
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                errors.motherId ? "border-red-300" : "border-gray-300"
              }`}
            >
              <option value="">Select mother/parent</option>
              {mothers.map((mother) => (
                <option key={mother.id} value={mother.id}>
                  {mother.name} - {mother.phone}
                </option>
              ))}
            </select>
            {errors.motherId && (
              <p className="text-sm text-red-600 mt-1">{errors.motherId}</p>
            )}
          </div>
        </div>

        {/* Birth Details */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Birth Details (Optional)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="birthWeight"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Birth Weight (kg)
              </label>
              <input
                id="birthWeight"
                type="number"
                step="0.1"
                min="0"
                max="10"
                value={formData.birthWeight}
                onChange={(e) =>
                  setFormData({ ...formData, birthWeight: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="e.g., 3.2"
              />
            </div>

            <div>
              <label
                htmlFor="gestationalAge"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Gestational Age (weeks)
              </label>
              <input
                id="gestationalAge"
                type="number"
                min="20"
                max="45"
                value={formData.gestationalAge}
                onChange={(e) =>
                  setFormData({ ...formData, gestationalAge: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="e.g., 39"
              />
            </div>
          </div>
        </div>

        {/* Medical Flags */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Medical Flags</h3>
            <button
              type="button"
              onClick={addMedicalFlag}
              className="px-3 py-1 text-sm bg-teal-50 text-teal-600 rounded-lg hover:bg-teal-100 transition-colors"
            >
              Add Flag
            </button>
          </div>

          {formData.medicalFlags.map((flag, index) => (
            <div key={index} className="flex items-center space-x-2 mb-2">
              <input
                type="text"
                value={flag}
                onChange={(e) => updateMedicalFlag(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="e.g., Allergic to eggs, Premature birth"
              />
              <button
                type="button"
                onClick={() => removeMedicalFlag(index)}
                className="p-2 text-red-500 hover:text-red-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Guardian Contact */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Guardian/Alternate Contact (Optional)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="guardianName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Name
              </label>
              <input
                id="guardianName"
                type="text"
                value={formData.guardianContact.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    guardianContact: {
                      ...formData.guardianContact,
                      name: e.target.value,
                    },
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="Guardian name"
              />
            </div>

            <div>
              <label
                htmlFor="guardianPhone"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Phone
              </label>
              <input
                id="guardianPhone"
                type="tel"
                value={formData.guardianContact.phone}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    guardianContact: {
                      ...formData.guardianContact,
                      phone: e.target.value,
                    },
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="+1234567890"
              />
            </div>

            <div>
              <label
                htmlFor="guardianRelationship"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Relationship
              </label>
              <input
                id="guardianRelationship"
                type="text"
                value={formData.guardianContact.relationship}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    guardianContact: {
                      ...formData.guardianContact,
                      relationship: e.target.value,
                    },
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="e.g., Grandmother, Aunt"
              />
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Register Child</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChildRegistrationForm;
