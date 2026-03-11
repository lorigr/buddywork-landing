"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { PlusCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Markdown from "react-markdown";
import {
  getTutorials,
  createTutorial,
  updateTutorial,
  deleteTutorial,
} from "@/fetch/tutorialFetch";
import { toast } from "sonner";
import { Switch } from "@/components/ui/switch";

type Language = "en" | "it";

export interface Tutorial {
  _id: string;
  language: string;
  title: string;
  description: string;
  text: string;
  video: string;
  visible: boolean;
  adminonly: boolean;
}

export default function TutorialsEditor() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [content, setContent] = useState("");
  const [selectedTutorial, setSelectedTutorial] = useState<Tutorial | null>(
    null,
  );
  const [formData, setFormData] = useState({
    title: "",
    language: "",
    description: "",
    video: "",
    visible: true,
    adminonly: false,
  });

  useEffect(() => {
    loadTutorials();
  }, []);

  const loadTutorials = async () => {
    try {
      const data = await getTutorials();
      setTutorials(data);
    } catch (error) {
      toast.error("Failed to fetch tutorials");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = (tutorial: Tutorial) => {
    setSelectedTutorial(tutorial);
    setFormData({
      title: tutorial.title,
      language: tutorial.language,
      description: tutorial.description,
      video: tutorial.video || "",
      visible: tutorial.visible,
      adminonly: tutorial.adminonly || false,
    });
    setContent(tutorial.text);
    setShowForm(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (selectedTutorial) {
        const updated = await updateTutorial(selectedTutorial._id, {
          ...formData,
          text: content,
        });
        setTutorials(
          tutorials.map((t) => (t._id === updated._id ? updated : t)),
        );
      } else {
        const created = await createTutorial({
          ...formData,
          text: content,
        } as Omit<Tutorial, "id">);
        setTutorials([...tutorials, created]);
      }

      // Reset form
      setShowForm(false);
      setSelectedTutorial(null);
      setContent("");
      setFormData({
        title: "",
        language: "",
        description: "",
        video: "",
        visible: true,
        adminonly: false,
      });

      toast.success("Tutorial saved successfully");
    } catch (error) {
      toast.error("Failed to save tutorial");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this tutorial?"))
      return;

    setIsLoading(true);
    try {
      await deleteTutorial(id);
      setTutorials(tutorials.filter((t) => t._id !== id));
      toast.success("Tutorial deleted successfully");
    } catch (error) {
      toast.error("Failed to delete tutorial");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-32 w-32 animate-spin rounded-full border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-base-content">Tutorials</h1>
        <Button
          onClick={() => {
            setSelectedTutorial(null);
            setFormData({
              title: "",
              language: "",
              description: "",
              video: "",
              visible: true,
              adminonly: false,
            });
            setContent("");
            setShowForm(!showForm);
          }}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Tutorial
        </Button>
      </div>

      {showForm && (
        <Card className="mb-6 bg-base-100">
          <CardHeader>
            <CardTitle>
              {selectedTutorial ? "Edit Tutorial" : "New Tutorial"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Enter tutorial title"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="language">Language</Label>
                <Select
                  value={formData.language}
                  onValueChange={(value) =>
                    setFormData({ ...formData, language: value as Language })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="it">Italian</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="visible">Visibility</Label>
                <Switch
                  checked={formData.visible}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, visible: checked })
                  }
                  aria-label="Toggle visibility"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="adminonly">Admin Only</Label>
                <Switch
                  checked={formData.adminonly}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, adminonly: checked })
                  }
                  aria-label="Toggle admin only"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Enter tutorial description"
                />
              </div>

              <div className="grid gap-2">
                <Label htmlFor="text">Content</Label>
                <Tabs defaultValue="edit" className="w-full">
                  <TabsList>
                    <TabsTrigger value="edit">Edit</TabsTrigger>
                    <TabsTrigger value="preview">Preview</TabsTrigger>
                  </TabsList>
                  <TabsContent value="edit">
                    <Textarea
                      id="text"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Enter tutorial content using Markdown"
                      className="min-h-[400px] font-mono"
                    />
                  </TabsContent>
                  <TabsContent
                    value="preview"
                    className="prose dark:prose-invert"
                  >
                    <div className="rounded-md border p-4">
                      <Markdown>{content}</Markdown>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="video">Video URL</Label>
                <Input
                  id="video"
                  type="url"
                  value={formData.video}
                  onChange={(e) =>
                    setFormData({ ...formData, video: e.target.value })
                  }
                  placeholder="Enter video URL"
                />
              </div>

              <Button type="submit" className="w-full">
                {selectedTutorial ? "Update Tutorial" : "Save Tutorial"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tutorials.map((tutorial) => (
          <Card
            key={tutorial._id}
            className={`bg-base-100 ${!tutorial.visible ? "opacity-30" : ""} ${
              tutorial.adminonly ? "border-primary" : ""
            }`}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{tutorial.title}</CardTitle>
                {tutorial.adminonly && (
                  <span className="rounded-full bg-primary px-2 py-1 text-xs text-primary-foreground">
                    Admin
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose mb-4 max-h-[200px] overflow-y-auto dark:prose-invert">
                <Markdown>{tutorial.text}</Markdown>
              </div>
              {tutorial.video && (
                <div className="relative mb-4 aspect-video">
                  <iframe
                    src={tutorial.video}
                    className="absolute inset-0 h-full w-full"
                    allowFullScreen
                  />
                </div>
              )}
              <div className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => handleEditClick(tutorial)}
                >
                  Edit
                </Button>
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(tutorial._id)}
                  disabled={isLoading}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
