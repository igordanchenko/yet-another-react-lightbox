import * as React from "react";

import { ComponentProps } from "../types";
import { createModule } from "../config";
import { useLayoutEffect } from "../hooks";
import { composePrefix, cssClass } from "../utils";
import { CloseIcon, IconButton } from "../components";
import { useContainerRect } from "../hooks/useContainerRect";
import { useController } from "./Controller";
import { ACTION_CLOSE, MODULE_TOOLBAR } from "../consts";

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
