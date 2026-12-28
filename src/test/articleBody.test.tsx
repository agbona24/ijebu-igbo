import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ArticleBody from "@/components/site/ArticleBody";
import { BLOG_POSTS } from "@/data/blogPosts";

describe("ArticleBody", () => {
  it("renders headings, lists, bold and italic", () => {
    const { container } = render(<ArticleBody content={["## Title", "Some **bold** and *soft* text", "- one\n- two", "1. first\n2. second"]} />);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Title");
    expect(screen.getAllByRole("listitem").map((l) => l.textContent)).toEqual(["one", "two", "first", "second"]);
    expect(container.querySelector("strong")?.textContent).toBe("bold");
    expect(container.querySelector("em")?.textContent).toBe("soft");
    expect(container.querySelector("p")?.className).toBe("drop-cap");
  });

  it("leaves no stray markup in any library article", () => {
    for (const post of BLOG_POSTS) {
      const { container, unmount } = render(<ArticleBody content={post.content} />);
      expect(container.textContent, post.slug).not.toMatch(/\*|##/);
      unmount();
    }
  });
});
