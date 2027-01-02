import * as React from "react";

import { CloseIcon, IconButton } from "../components";
import { createModule } from "../config";
import { ACTION_CLOSE, MODULE_TOOLBAR } from "../consts";
import { useLayoutEffect } from "../hooks";
import { useContainerRect } from "../hooks/useContainerRect";
import type { ComponentProps } from "../types";
import { composePrefix, cssClass } from "../utils";
import { useController } from "./Controller";

function cssPrefix(value?: string) {
  return composePrefix(MODULE_TOOLBAR, value);
}

export function Toolbar({ toolbar: { buttons }, render: { buttonClose, iconClose }, styles }: ComponentProps) {
  const { close, setToolbarWidth } = useController();
  const { setContainerRef, containerRect } = useContainerRect();

  useLayoutEffect(() => {
    setToolbarWidth(containerRect?.width);
  }, [setToolbarWidth, containerRect?.width]);

  const renderCloseButton = () => {
    if (buttonClose) return buttonClose();

    return <IconButton key={ACTION_CLOSE} label="Close" icon={CloseIcon} renderIcon={iconClose} onClick={close} />;
  };

  return (
    <div ref={setContainerRef} style={styles.toolbar} className={cssClass(cssPrefix())}>
      {buttons?.map((button) => (button === ACTION_CLOSE ? renderCloseButton() : button))}
    </div>
  );
}

export const ToolbarModule = createModule(MODULE_TOOLBAR, Toolbar);
