// Application entry point exporting App.page for both the DOM UI and site-actions.js.
import { HubPage } from "./hub-page.js";

export class App {
  static page = new HubPage();
}

App.page.mount();
