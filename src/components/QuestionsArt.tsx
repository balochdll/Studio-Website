import { Drawing } from "@/components/Drawing";
import { RiseGroups } from "@/components/ui/RiseGroups";

/**
 * The one drawing for "Questions" sections: a question, then its answer. Put it under any
 * Questions heading; it plays while on screen and needs nothing passed in.
 */
export function QuestionsArt({ className = "" }: { className?: string }) {
  return (
    <RiseGroups>
      <Drawing name="questions" className={`max-w-[22rem] ${className}`} />
    </RiseGroups>
  );
}
