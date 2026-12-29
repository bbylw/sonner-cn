import { getInstallCommand, PACKAGE_MANAGERS, usePackageManager } from "../lib/site";
import { CopyButton } from "./CopyButton";

interface InstallBarProps {
  variant?: "pill" | "block";
  centered?: boolean;
}

export function InstallBar({ variant = "pill", centered = false }: InstallBarProps) {
  const { pm, setPm } = usePackageManager();
  const command = getInstallCommand(pm);

  if (variant === "block") {
    return (
      <div className="install-block">
        <div className="install-block__bar">
          <div className="pm-tabs pm-tabs--dark" role="group" aria-label="选择包管理器">
            {PACKAGE_MANAGERS.map((item) => (
              <button
                key={item}
                type="button"
                className={pm === item ? "is-active" : undefined}
                onClick={() => setPm(item)}
                aria-pressed={pm === item}
              >
                {item}
              </button>
            ))}
          </div>
          <CopyButton text={command} className="codeblock__copy" />
        </div>
        <pre className="install-block__pre">
          <code>
            <span className="install-block__prompt" aria-hidden="true">
              $
            </span>
            {command}
          </code>
        </pre>
      </div>
    );
  }

  return (
    <div className={`install-pill${centered ? " install-pill--center" : ""}`}>
      <div className="pm-tabs" role="group" aria-label="选择包管理器">
        {PACKAGE_MANAGERS.map((item) => (
          <button
            key={item}
            type="button"
            className={pm === item ? "is-active" : undefined}
            onClick={() => setPm(item)}
            aria-pressed={pm === item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="install-pill__cmd">
        <span className="install-pill__prompt" aria-hidden="true">
          $
        </span>
        <code>{command}</code>
        <CopyButton text={command} />
      </div>
    </div>
  );
}
