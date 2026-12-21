import { renderInlinePrompt, splitDataMechanismLines, splitTransformSteps } from '../lib/pythonHighlight';

interface DataMechanismBoxProps {
  text: string;
}

/**
 * Renders `dataMechanism` examples as clean inline flow cards, breaking onto a
 * new line before each `→` step so input and output align cleanly.
 */
export function DataMechanismBox({ text }: DataMechanismBoxProps) {
  const groups = splitDataMechanismLines(text);

  return (
    <div className="space-y-2">
      {groups.map((group, gi) => {
        const steps = splitTransformSteps(group);
        return (
          <div
            key={gi}
            className="rounded-xl border border-indigo-200/80 bg-indigo-50/50 px-3.5 py-2.5 text-sm leading-[1.65] text-indigo-950"
          >
            {steps.length <= 1 ? (
              renderInlinePrompt(steps[0] ?? group)
            ) : (
              <div className="space-y-1">
                {steps.map((step, si) => (
                  <div key={si} className="break-words">
                    {si > 0 && (
                      <span className="mr-1.5 font-semibold text-indigo-600 dark:text-indigo-300">
                        →
                      </span>
                    )}
                    {renderInlinePrompt(step)}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
