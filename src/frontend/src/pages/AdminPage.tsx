import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ExternalLink, FlaskConical, Lock, Settings } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import { useFilmChart, useUpdateFilmChartEntry } from "../hooks/useFilmChart";
import {
  useResourceLinks,
  useUpdateResourceLinks,
} from "../hooks/useResourceLinks";
import type { FilmChartEntry } from "../types";

function AccessDenied() {
  return (
    <div className="text-center py-20" data-ocid="admin-access-denied">
      <Lock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
      <h2 className="font-display font-bold text-foreground text-xl mb-2">
        Instructor Access Only
      </h2>
      <p className="type-body-sm text-muted-foreground">
        Log in with your instructor account via the Login button to access admin
        features.
      </p>
    </div>
  );
}

function FilmChartAdmin() {
  const { data: entries, isLoading } = useFilmChart();
  const updateEntry = useUpdateFilmChartEntry();
  const [editing, setEditing] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<FilmChartEntry>>({});

  const startEdit = (entry: FilmChartEntry) => {
    setEditing(String(entry.id));
    setEditValues({ ...entry });
  };

  const saveEdit = async (entry: FilmChartEntry) => {
    try {
      await updateEntry.mutateAsync({
        id: entry.id,
        entry: { ...entry, ...editValues } as FilmChartEntry,
      });
      setEditing(null);
      toast.success("Entry updated");
    } catch {
      toast.error("Failed to update entry");
    }
  };

  if (isLoading) return <Skeleton className="h-40 w-full" />;

  return (
    <div className="space-y-3" data-ocid="admin-film-chart">
      <p className="type-caption">
        Edit development times for each film stock. Times must include units
        (e.g. "7:30 min").
      </p>
      {entries?.map((entry) => {
        const isEditing = editing === String(entry.id);
        return (
          <div
            key={String(entry.id)}
            className="bg-muted/20 border border-border rounded p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-semibold text-foreground">
                {entry.filmBrand}
              </h3>
              {!isEditing && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => startEdit(entry)}
                  data-ocid={`edit-entry-${String(entry.id)}`}
                >
                  Edit
                </Button>
              )}
            </div>
            {isEditing ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: "d76StockTime", label: "D-76 Stock" },
                    { key: "d76OneToOneTime", label: "D-76 1:1" },
                    { key: "ecoProDevTime", label: "EcoPro Dev" },
                  ].map(({ key, label }) => (
                    <div key={key}>
                      <Label className="type-label">{label}</Label>
                      <Input
                        value={
                          (editValues as Record<string, string>)[key] ?? ""
                        }
                        onChange={(e) =>
                          setEditValues((v) => ({
                            ...v,
                            [key]: e.target.value,
                          }))
                        }
                        className="mt-1 font-mono"
                        data-ocid={`edit-field-${key}`}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={() => saveEdit(entry)}
                    disabled={updateEntry.isPending}
                    data-ocid="save-entry-btn"
                  >
                    {updateEntry.isPending ? "Saving…" : "Save"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setEditing(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2 text-xs">
                <span className="text-muted-foreground">
                  D-76 Stock:{" "}
                  <span className="text-accent font-mono">
                    {entry.d76StockTime}
                  </span>
                </span>
                <span className="text-muted-foreground">
                  D-76 1:1:{" "}
                  <span className="text-accent font-mono">
                    {entry.d76OneToOneTime}
                  </span>
                </span>
                <span className="text-muted-foreground">
                  EcoPro Dev:{" "}
                  <span className="text-accent font-mono">
                    {entry.ecoProDevTime}
                  </span>
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ResourceLinksAdmin() {
  const { data: links, isLoading } = useResourceLinks();
  const updateLinks = useUpdateResourceLinks();
  const [formsUrl, setFormsUrl] = useState("");
  const [cheqroomUrl, setCheqroomUrl] = useState("");
  const [initialized, setInitialized] = useState(false);

  if (!initialized && links) {
    setFormsUrl(links.microsoftFormsUrl);
    setCheqroomUrl(links.cheqroomUrl);
    setInitialized(true);
  }

  const handleSave = async () => {
    try {
      await updateLinks.mutateAsync({
        microsoftFormsUrl: formsUrl,
        cheqroomUrl,
      });
      toast.success("Links updated");
    } catch {
      toast.error("Failed to update links");
    }
  };

  if (isLoading) return <Skeleton className="h-40 w-full" />;

  return (
    <div className="space-y-4" data-ocid="admin-resource-links">
      <p className="type-caption">
        Update the external links shown to students on the Resources page.
      </p>
      <div>
        <Label className="type-label">
          Microsoft Forms URL (Safety Contract)
        </Label>
        <Input
          value={formsUrl}
          onChange={(e) => setFormsUrl(e.target.value)}
          placeholder="https://forms.office.com/..."
          className="mt-1"
          data-ocid="forms-url-input"
        />
      </div>
      <div>
        <Label className="type-label">Cheqroom URL (Equipment Checkout)</Label>
        <Input
          value={cheqroomUrl}
          onChange={(e) => setCheqroomUrl(e.target.value)}
          placeholder="https://app.cheqroom.com/..."
          className="mt-1"
          data-ocid="cheqroom-url-input"
        />
      </div>
      <Button
        onClick={handleSave}
        disabled={updateLinks.isPending}
        className="gap-2 bg-accent text-accent-foreground hover:bg-accent/80 font-semibold"
        data-ocid="save-links-btn"
      >
        {updateLinks.isPending ? "Saving…" : "Save Links"}
      </Button>
    </div>
  );
}

export default function AdminPage() {
  const { isLoggedIn, isAdmin, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (!isLoggedIn || !isAdmin) {
    return <AccessDenied />;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Settings className="w-6 h-6 text-accent shrink-0" />
        <div>
          <h1 className="type-headline">Admin Panel</h1>
          <p className="type-caption mt-0.5">
            Manage film chart and resource links
          </p>
        </div>
      </div>

      <Tabs defaultValue="chart" data-ocid="admin-tabs">
        <TabsList className="w-full grid grid-cols-2 bg-muted/30">
          <TabsTrigger
            value="chart"
            className="gap-1.5 text-xs"
            data-ocid="admin-tab-chart"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            Film Chart
          </TabsTrigger>
          <TabsTrigger
            value="links"
            className="gap-1.5 text-xs"
            data-ocid="admin-tab-links"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Links
          </TabsTrigger>
        </TabsList>
        <TabsContent value="chart" className="mt-4">
          <FilmChartAdmin />
        </TabsContent>
        <TabsContent value="links" className="mt-4">
          <ResourceLinksAdmin />
        </TabsContent>
      </Tabs>
    </div>
  );
}
