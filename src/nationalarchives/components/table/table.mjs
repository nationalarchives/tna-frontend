import { TableExpandable } from "./TableExpandable.mjs";
import { TableScrollable } from "./TableScrollable.mjs";

export class Table {
  constructor($module) {
    /* eslint-disable-next-line no-new */
    new TableScrollable($module);
    /* eslint-disable-next-line no-new */
    new TableExpandable($module);
  }
}
