"use client";
import { useEffect, useState } from "react";
import { useNotes } from "@/hooks/useNotes";
import { useSocket } from "@/hooks/useSocket";
import { Button } from "./ui/button";
import NoteSkeleton from "./NoteSkeleton";
import NoteCard from "@/components/NoteCard";
import { AlertCircleIcon, Plus } from "lucide-react";
import { NoteFormModal } from "./NoteFormModel";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { Color, COLORS } from "@/types";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { useDebouncedCallback } from "use-debounce";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
  SelectGroup,
} from "./ui/select";
import { Skeleton } from "./ui/skeleton";

const colorBgMap: Record<string, string> = {
  yellow: 'bg-yellow-100 border-yellow-300',
  blue: 'bg-blue-100 border-blue-300',
  green: 'bg-green-100 border-green-300',
  purple: 'bg-purple-100 border-purple-300',
  orange: 'bg-orange-100 border-orange-300',
  pink: 'bg-pink-100 border-pink-300',
};

const NoteListBoard = () => {
  const [titleFilter, setTitleFilter] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState<string>("");
  const [colorFilter, setColorFilter] = useState<Color | undefined>(undefined);
  const { data: notes, isLoading, error } = useNotes(titleFilter, colorFilter);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // activates real‑time refetch
  useSocket();

  const handleSearch = useDebouncedCallback(
    (e) => setTitleFilter(e.target.value),
    500,
  );

  useEffect(() => { }, []);
  if (isLoading) {
    return (
      <div className="container mx-auto p-4">
        <div className="container h-auto flex flex-col justify-center p-4">
          <div className="flex flex-wrap justify-between items-center mb-6">
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-24" />
          </div>
          <div className="w-full my-2 flex flex-col items-center justify-center gap-4">
            <Skeleton className="h-6 max-w-xs min-w-3xs" />
            <div className="max-w-xs min-w-3xs flex justify-center flex-col gap-2">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6  max-w-xs min-w-3xs" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <NoteSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <>
        <div className="container mx-auto p-4">
          <div className="flex flex-wrap justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Note Board</h1>
            <Button
              className="cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <Plus className="h-4 w-4 mr-2" /> New Note
            </Button>
          </div>
          <FieldGroup className="w-full my-2 flex items-center justify-items-start gap-3 flex-wrap">
            <Input
              value={search}
              className="max-w-xs min-w-3xs"
              type="search"
              onChange={(e) => {
                setSearch(e.target.value);
                handleSearch(e);
              }}
              placeholder="Search by title..."
            />
            <Field className="max-w-xs min-w-3xs flex gap-2 flex-wrap">
              <FieldLabel className="w-auto" htmlFor="color">
                Filter By Color
              </FieldLabel>
              <Select
                value={colorFilter ?? "all"}          // convert undefined to a sentinel string
                onValueChange={(value) => {
                  if (value === "all") {
                    setColorFilter(undefined);        // clear the filter
                  } else {
                    setColorFilter(value as Color);   // apply the selected color
                  }
                }}
              >
                <SelectTrigger id="color">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem
                      key={"all"}

                      value="all"
                    >
                      All  Colors
                    </SelectItem>
                    {COLORS.map((color, i) => (
                      <SelectItem
                        className={`rounded-full border-2 bg-${colorBgMap[color]}-500`}
                        key={i}
                        value={color}
                      >
                        {color}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
          </FieldGroup>
        </div>
        <div className="mx-auto flex justify-center items-center mb-6">
          <Alert variant="destructive" className="max-w-md">
            <AlertCircleIcon />
            <AlertTitle>Fetching failed</AlertTitle>
            <AlertDescription>
              {
                (error as any)?.response?.data?.message ||
                error.message ||
                "Failed to load Notes..."
              }
            </AlertDescription>
          </Alert>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="container mx-auto p-4">
        <div className="flex flex-wrap justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Note Board</h1>
          <Button
            className="cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus className="h-4 w-4 mr-2" /> New Note
          </Button>
        </div>
        <FieldGroup className="w-full my-2 flex items-center justify-items-start gap-3 flex-wrap">
          <Input
            value={search}
            className="max-w-xs min-w-3xs"
            type="search"
            onChange={(e) => {
              setSearch(e.target?.value);
              handleSearch(e);
            }}
            placeholder="Search by title..."
          />
          <Field className="max-w-xs min-w-3xs flex gap-2 flex-wrap">
            <FieldLabel className="w-auto" htmlFor="color">
              Filter By Color
            </FieldLabel>
            <Select defaultValue={colorFilter} value={colorFilter}>
              <SelectTrigger id="color">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem
                    key={"default"}
                    onClick={(e) => setColorFilter(undefined)}
                    value={undefined}
                  >
                    No value
                  </SelectItem>
                  {COLORS.map((color, i) => (
                    <SelectItem
                      className={`rounded-full border-2 bg-${color}-500`}
                      key={i}
                      onClick={() => setColorFilter(color)}
                      value={color}
                    >
                      {color}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </FieldGroup>
      </div>
      {notes?.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          No notes yet. Click "New Note" to create one!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {notes?.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      )}

      <NoteFormModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default NoteListBoard;
