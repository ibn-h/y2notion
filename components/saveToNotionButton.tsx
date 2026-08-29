import { NotionPage, NotionDataSource } from "../lib/notion";
import { useState, useEffect } from "react";
import { useUser, useClerk } from "@clerk/nextjs";
import { toast } from "sonner";

function SaveToNotionButton({ summary }: { summary: string }) {
  const { openSignIn } = useClerk();
  const { isSignedIn, user } = useUser();

  const [pages, setPages] = useState<NotionPage[]>([]);
  const [dataSources, setDataSources] = useState<NotionDataSource[]>([]);
  const [notionIsConnected, setNotionIsConnected] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<
    NotionPage | NotionDataSource
  >();

  const [savingToNotion, setSavingToNotion] = useState(false);

  useEffect(() => {
    if (!isSignedIn) return;

    const init = async () => {
      const { notionIsConnected } = await fetch("/api/notion/auth-status").then(
        (res) => res.json(),
      );

      setNotionIsConnected(notionIsConnected);

      if (notionIsConnected) {
        const locationsResponse = await fetch("/api/notion/locations");

        if (!locationsResponse.ok) {
          console.error("Something went wrong retrieving Notion locations.");
          return;
        }

        const { pages, dataSources } = await locationsResponse.json();

        setPages(pages);
        setDataSources(dataSources);
      }
    };

    init();
  }, [isSignedIn]);

  const handleSave = async () => {
    if (!isSignedIn) {
      openSignIn({ forceRedirectUrl: "api/notion/auth" });
      return;
    }

    if (!notionIsConnected) {
      const returnUrl = encodeURIComponent(location.href);

      location.href = `/api/notion/auth?returnUrl=${returnUrl}`;

      return;
    }

    if (selectedLocation == null) {
      toast.error("You need to select a location first.");
      return;
    }

    const page_id =
      selectedLocation?.object == "page" ? selectedLocation.id : undefined;
    const data_source_id =
      selectedLocation?.object == "data_source"
        ? selectedLocation.id
        : undefined;

    setSavingToNotion(true);

    const response = await fetch("/api/notion/create-page", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ content: summary, page_id, data_source_id }),
    });

    const { success } = await response.json();

    if (success) {
      toast.success(`Notion page has been saved to ${selectedLocation?.title}`);
    } else {
      toast.error(
        "Saving to Notion is temporarily unavailable. We're working on a fix.",
      );
    }

    setSavingToNotion(false);
  };

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "__add_more__") {
      window.location.href = "/api/notion/auth";
      return;
    }

    const [type, id] = e.target.value.split(":");

    const location =
      type == "p"
        ? pages.find((p) => p.id == id)
        : dataSources.find((ds) => ds.id == id);

    setSelectedLocation(location);
  };

  return (
    <div className="flex items-stretch justify-center gap-2">
      {notionIsConnected && (
        <select className="input w-50" onChange={handleSelect}>
          <option value="">Choose a location...</option>
          <optgroup label="Pages">
            {pages.map((page) => (
              <option key={page.id} value={"p:" + page.id}>
                {page.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Data Sources">
            {dataSources.map((ds) => (
              <option key={ds.id} value={"ds:" + ds.id}>
                {ds.title}
              </option>
            ))}
          </optgroup>

          <option value="__add_more__">+ Add more locations...</option>
        </select>
      )}
      <button
        className="btn btn-accent w-fit"
        onClick={handleSave}
        disabled={!pages}
      >
        {savingToNotion ? "Saving..." : "Save to Notion"}
      </button>
    </div>
  );
}

export default SaveToNotionButton;
