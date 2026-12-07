import classNames from "classnames";
import React from "react";

import { ISkillsIcon, MappingComponent } from "./SkillsIcon.type";

const SkillsIcon = React.memo(function SkillsIcon({ icon, direction = "horizontal", size = 60, className }: ISkillsIcon) {
  const Icon = MappingComponent[icon].icon;
  const title = MappingComponent[icon].title;
  const vertical = direction === "vertical";
  const classes = classNames("flex items-center justify-center text-center", vertical ? "flex-col gap-3 p-4" : "gap-2 px-3 py-2", className);
  return (
    <div className={classes}>
      <Icon size={size} />
      <span className="text-sm font-medium">
        {title}
      </span>
    </div>
  );
});

export default SkillsIcon;
