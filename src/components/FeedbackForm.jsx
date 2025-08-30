import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [submissions, setSubmissions] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.feedback) return;
    setSubmissions((prev) => [...prev, form]);
    setForm({ name: "", email: "", feedback: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-xl mx-auto space-y-8">
        <Card className="p-6 space-y-6 shadow-md">
          <h2 className="text-2xl font-semibold text-center">Feedback Form</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm font-medium">Your Name</label>
              <Input
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium">Your Email</label>
              <Input
                name="email"
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block mb-1 text-sm font-medium p-4">Your Feedback</label>
              <Textarea
                name="feedback"
                placeholder="Write your feedback here..."
                value={form.feedback}
                onChange={handleChange}
              />
            </div>
            <Button type="submit" className="w-full">Submit</Button>
          </form>
        </Card>

        {submissions.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-medium">Submitted Feedback</h3>
            {submissions.map((entry, idx) => (
              <Card key={idx} className="p-4 space-y-2 shadow-sm">
                <p><strong>Name:</strong> {entry.name}</p>
                <p><strong>Email:</strong> {entry.email}</p>
                <p><strong>Feedback:</strong> {entry.feedback}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
