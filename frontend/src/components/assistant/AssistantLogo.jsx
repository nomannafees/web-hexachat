import AssistantIcon from "./AssistantIcon";

/* Mark + "HexaBot" wordmark, for welcome screens. */
export default function AssistantLogo({ size = 76 }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <span style={{ filter: "drop-shadow(0 8px 18px rgba(139,92,246,0.35))" }}>
        <AssistantIcon size={size} animated />
      </span>
      <span
        className="text-[28px] font-extrabold tracking-tight"
        style={{
          backgroundImage: "linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899)",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        HexaBot
      </span>
    </div>
  );
}