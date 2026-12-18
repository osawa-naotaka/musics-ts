import type { PublishEvent } from "../event";
import { h } from "../lib";
import type { Action, SelectorChange } from "../types";
import { getSelectorLabel } from "../types";

type SelectorLabelOpt = {
    selector: SelectorChange;
    isChecked?: boolean;
    actPub: PublishEvent<Action>;
};

export function SelectorLabel({ selector, isChecked, actPub }: SelectorLabelOpt): HTMLLabelElement {
    const input = h("input", { type: "radio", name: selector.type, id: selector.id, checked: isChecked === true });
    input.addEventListener("change", () => actPub("change_selector", selector));

    const span = h("span", {}, getSelectorLabel(selector));
    const label = h("label", {}, input, span);

    return label;
}
