"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import GameControls from "./GameControls";
import GameField from "./GameField";
import GameModal from "./GameModal";
import PresskitForm from "./PresskitForm";

const OBJECTS = [
  "KeyRound",
  "Ghost",
  "BookOpen",
  "Soup",
  "Lamp",
  "Clock",
  "Coffee",
  "Headphones",
  "Glasses",
];

export default function GameWrapper() {
  const [started, setStarted] = useState(false);
  const [foundObjects, setFoundObjects] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);

  function startSearch() {
    setFoundObjects([]);
    setShowModal(false);
    setStarted(true);
  }

  function stopSearch() {
    setStarted(false);
    setShowModal(false);
    setFoundObjects([]);
  }

  function findObject(object: string) {
    if (foundObjects.includes(object)) return;

    const updatedObjects = [...foundObjects, object];
    setFoundObjects(updatedObjects);

    if (updatedObjects.length === OBJECTS.length) {
      setShowModal(true);
    }
  }

  return (
    <div className="w-full space-y-6">
      {!started ? (
        <>
          <GameControls
            foundCount={foundObjects.length}
            onStart={startSearch}
          />

          <GameField
            foundObjects={foundObjects}
            onFind={findObject}
            isSearching={started}
          />

          <div className="max-w-xl mx-auto flex flex-col items-center justify-between gap-3 text-center">
            <h3 className="text-3xl font-semibold">
              Already know what you&apos;re looking for?
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Skip the search and jump straight into creating your request. You
              can add all the details manually.
            </p>
            <Button
              size="lg"
              className="max-w-xs w-full cursor-pointer"
              onClick={() => setShowModal(true)}
            >
              Download EPK
            </Button>
          </div>

          {showModal && (
            <GameModal
              onClose={() => {
                setShowModal(false);
                stopSearch();
              }}
            />
          )}
        </>
      ) : (
        <>
          <section className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex-1 flex items-center justify-between gap-4 w-full">
              <div className="flex items-center gap-4">
                <span className="h-px w-8 bg-primary" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-primary">
                  Look carefully… some objects may be floating somewhere. (They
                  say...)
                </span>
              </div>
              <span className="font-mono text-sm uppercase text-primary">
                {foundObjects.length} / {OBJECTS.length} Clues
              </span>
            </div>

            <div className="w-full md:w-fit">
              <Button
                variant="outline"
                className="w-full md:w-fit"
                onClick={stopSearch}
              >
                <X className="mr-2 h-4 w-4" />
                Exit Search
              </Button>
            </div>
          </section>

          <GameField
            foundObjects={foundObjects}
            onFind={findObject}
            isSearching={started}
          />

          {showModal && (
            <GameModal
              onClose={() => {
                setShowModal(false);
                stopSearch();
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
