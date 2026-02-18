import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { useUserStore } from "@/store/user";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import Form from "next/form";
import { Textarea } from "./ui/textarea";
import { useEffect, useState } from "react";
import Dropzone from "react-dropzone";
import { useCallback } from "react";
import { Card } from "./ui/card";
import { profileHandler } from "@/lib/profile-handler";

function CreateProfile() {
	const [file, setFile] = useState<File | null>(null);
	const [preview, setPreview] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    // Create a local URL for the preview
    const objectUrl = URL.createObjectURL(selectedFile);
    setPreview(objectUrl);

    // Clean up memory when the component unmounts or file changes
    return () => URL.revokeObjectURL(objectUrl);
  }, []);

  return (
    <Dialog>
      <DialogTrigger className="w-full" asChild>
        <Button variant="outline">Profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="flex flex-col items-center gap-6">
          <DialogTitle className="md:text-4xl">Create Profile</DialogTitle>
          <DialogDescription>
            Complete the following form and click 'create'. Or 'cancel' if you
            do not wish to proceed with profile creation.
          </DialogDescription>
        </DialogHeader>
        <Dropzone onDrop={onDrop}>
          {({ getRootProps, getInputProps }) => (
            <Card className="h-40 w-full text-center justify-center items-center p-2">
              <div {...getRootProps()}>
                <input {...getInputProps()} />
                {!preview && (
                  <p>Drag 'n' drop some files here, or click to select files</p>
                )}
                {preview && (
                  <Avatar className="h-34 w-34">
                    <AvatarImage className="object-cover" src={preview} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                )}
              </div>
            </Card>
          )}
        </Dropzone>
        <Form className="w-full flex flex-col gap-6" action={() => {}}>
          <div className="space-y-2">
            {/* Use an id/label for accessibility—crucial for interviews! */}
            <input
              type="text" // 'username' is not a valid type; use 'text'
              name="username"
              placeholder="Username"
              required
              className="w-full border border-lime-50 rounded-lg p-2 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <Textarea
		  	name="description"
            className="w-full max-w-[462px] md:min-h-[200px] overflow-hidden break-words whitespace-pre-wrap border-lime-50"
            rows={1}
            placeholder="Enter your public bio here..."
          />

          <div className="flex flex-row gap-3 justify-end mt-2">
            {/* 'Cancel' should usually be a 'ghost' or 'secondary' button */}
            <DialogClose asChild>
              <button
                type="button" // Important: prevents form submission
                className="h-11 px-6 rounded-full border border-input bg-background hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Cancel
              </button>
            </DialogClose>
            <button
			  formAction={profileHandler().handleCreate}
              className="h-11 px-6 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Create
            </button>
          </div>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

export function ProfileDialog() {
  const [mounted, setMounted] = useState(false);
  const userProfile = useUserStore((state: any) => state.profile);

  // useEffect only runs on the client after the first render
  useEffect(() => {
    setMounted(true);
  }, []);

  // While rendering on server or first client pass, return a consistent placeholder
  // or just the 'Create' version if that's your default.
  if (!mounted) {
    return (
      <Button variant="outline" disabled>
        Loading...
      </Button>
    );
  }

  if (!userProfile) return (<CreateProfile/>);
  return (
    <Dialog>
      <DialogTrigger className="w-full" asChild>
        <Button variant="outline">Profile</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader className="flex flex-row">
          <Avatar className="h-54 w-54">
            <AvatarImage
              src={userProfile?.image || "https://github.com/shadcn.png"}
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div className="flex flex-col justify-center gap-6">
            <DialogTitle className="text-4xl">
              {userProfile?.username || ""}
            </DialogTitle>
            <DialogDescription>
              {userProfile?.description || ""}
            </DialogDescription>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
