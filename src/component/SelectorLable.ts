import { h } from "../lib";
import type { Store } from "../Store";
import type { SelectorChange } from "../types";
import { getSelectorLabel } from "../types";

type SelectorLabelOpt = {
    selector: SelectorChange;
    isChecked?: boolean;
    store: Store;
};

export function SelectorLabel({ selector, isChecked, store }: SelectorLabelOpt): HTMLLabelElement {
    const input = h("input", { type: "radio", name: selector.type, id: selector.id, checked: isChecked === true });
    input.addEventListener("change", () => store.changeSelector(selector));

    const span = h("span", {}, getSelectorLabel(selector));
    const label = h("label", {}, input, span);

    return label;
}
