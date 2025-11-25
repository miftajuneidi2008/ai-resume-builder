"use client";
import React, { useState } from "react";
import { fullSchematype } from "../MulstistepForm";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

const Experience = () => {
  const [toggle, setIsToggle] = useState(false);
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext<fullSchematype>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experienceInfo",
  });

  const addExperience = () => {
    append({
      jobTitle: "",
      company: "",
      location: "",
      startDate: new Date(),
      endDate: new Date(),
      description: "",
    });
  };

  return (
    <div className="space-y-3">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">Experience</h2>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="relative rounded-lg border bg-gray-50 p-6"
        >
          <button
            type="button"
            onClick={() => remove(index)}
            className="absolute top-4 right-4 cursor-pointer text-red-500 hover:text-red-700"
          >
            <Trash2 size={16} />
          </button>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Job Title *
              </label>
              <input
                type="text"
                {...register(`experienceInfo.${index}.jobTitle`)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                placeholder="AJ Creative Designs"
              />
              {errors.experienceInfo?.[index]?.jobTitle && (
                <p className="mt-1 text-sm text-red-500">
                  {String(errors.experienceInfo[index]?.jobTitle?.message)}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Company *
              </label>
              <input
                type="text"
                {...register(`experienceInfo.${index}.company`)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                placeholder="shareholder"
              />
              {errors.experienceInfo?.[index]?.company && (
                <p className="mt-1 text-sm text-red-500">
                  {String(errors.experienceInfo[index]?.company?.message)}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Location *
              </label>
              <input
                type="text"
                {...register(`experienceInfo.${index}.location`)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                placeholder="100"
              />
              {errors.experienceInfo?.[index]?.location && (
                <p className="mt-1 text-sm text-red-500">
                  {String(errors.experienceInfo[index]?.location?.message)}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Start Date *
              </label>
              <input
                type="date"
                {...register(`experienceInfo.${index}.startDate`)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              {errors.experienceInfo?.[index]?.startDate && (
                <p className="mt-1 text-sm text-red-500">
                  {String(errors.experienceInfo[index]?.startDate?.message)}
                </p>
              )}
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                End Date *
              </label>
              <input
                type="date"
                {...register(`experienceInfo.${index}.endDate`)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center space-x-2">
                <div
                  className="relative my-2 flex h-4 w-10 cursor-pointer items-center rounded-md border border-gray-300"
                  onClick={() => setIsToggle(!toggle)}
                >
                  {" "}
                  <div
                    className={cn(
                      `absolute h-4 w-6 rounded-full bg-black/50`,
                      toggle ? "right-0" : "left-0",
                    )}
                  />{" "}
                </div>
              </div>
              {errors.experienceInfo?.[index]?.endDate && (
                <p className="mt-1 text-sm text-red-500">
                  {String(errors.experienceInfo[index]?.endDate?.message)}
                </p>
              )}
            </div>
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description *
              </label>
              <input
                type="text"
                {...register(`experienceInfo.${index}.description`)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 transition-all duration-200 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
              />
              {errors.experienceInfo?.[index]?.description && (
                <p className="mt-1 text-sm text-red-500">
                  {String(errors.experienceInfo[index]?.description?.message)}
                </p>
              )}
            </div>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addExperience}
        className="flex cursor-pointer items-center space-x-2 rounded-lg bg-blue-500 px-4 py-2 text-white transition-colors duration-200 hover:bg-blue-600"
      >
        <Plus size={16} />
        <span>Add Experience</span>
      </button>
    </div>
  );
};

export default Experience;
