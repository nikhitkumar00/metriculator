"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addWeight } from "@/db/db";

export default function WeightForm() {
  const [formData, setFormData] = useState({ weight: "", date: "" });
  const [errors, setErrors] = useState({ weight: "", date: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const validate = () => {
    let valid = true;
    const errors = { weight: "", date: "" };

    if (!formData.weight) {
      errors.weight = "Weight is required.";
      valid = false;
    } else if (isNaN(Number(formData.weight)) || Number(formData.weight) <= 0) {
      errors.weight = "Please enter a valid weight.";
      valid = false;
    }

    if (!formData.date) {
      errors.date = "Date is required.";
      valid = false;
    }

    setErrors(errors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      // Process form data
      const response = await addWeight(Number(formData.weight), formData.date);
      console.log("Form submitted:", response);
      // Reset form
      setFormData({ weight: "", date: "" });
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Add Reading</CardTitle>
          <CardDescription>Enter your weight reading below</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="weight">Weight</Label>
                <Input
                  id="weight"
                  name="weight"
                  type="number"
                  value={formData.weight}
                  onChange={handleChange}
                  required
                  aria-describedby="weight-error"
                />
                {errors.weight && (
                  <p id="weight-error" className="text-red-500 text-sm">
                    {errors.weight}
                  </p>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="date">Date</Label>
                <Input id="date" name="date" type="date" value={formData.date} onChange={handleChange} required aria-describedby="date-error" />
                {errors.date && (
                  <p id="date-error" className="text-red-500 text-sm">
                    {errors.date}
                  </p>
                )}
              </div>
              <Button type="submit" className="w-full">
                Add
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
