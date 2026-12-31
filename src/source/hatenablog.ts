import { EmbedSource } from "../embed_source.ts";

export default class HatenaBlog extends EmbedSource {
  #src: string;
  constructor(url: string) {
    super(url);
    this.#src = "https://hatenablog-parts.com/embed?" + new URLSearchParams({ url }).toString();
  }

  static override get meta() {
    return {
      name: "Hatena Blog",
      logo: "https://cdn.blog.st-hatena.com/images/common/meta-icon-global.png",
      origin: /https:\/\/[a-z0-9-]+\.hate(?:nablog|nadiary|blo)\.(?:com|jp)/,
    };
  }

  render(): HTMLElement {
    const iframe = createEl("iframe", {
      cls: ["external-embed", "node-insert-event"],
      attr: {
        src: this.#src,
        loading: "lazy",
      },
    });
    iframe.addEventListener("load", () => this.loaded());
    return iframe;
  }
}
