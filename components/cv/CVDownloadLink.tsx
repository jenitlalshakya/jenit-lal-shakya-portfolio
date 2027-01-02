"use client";

import { useState } from "react";
import { HiOutlineArrowDownTray } from "react-icons/hi2";
import { cvData, cvFileName } from "@/data/cvData";

type CVDownloadLinkProps = { className?: string; };

const CVDownloadLink = ({ className }: CVDownloadLinkProps) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleDownload = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError(false);

      const [{ pdf }, { CVDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/cv/CVDocument"),
      ]);

      const blob = await pdf(<CVDocument />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = cvFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (err) {
      console.error("CV generation failed:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      aria-label={`Download ${cvData.name} curriculum vitae as PDF`}
      className = { className }
    >
    {
      loading?(
    "Generating CV…"
      ): error ? (
        "Try again"
      ) : (
        <>
          Download CV (PDF)
          <HiOutlineArrowDownTray className="h-4 w-4" aria-hidden />
        </>
      )}
</button >


); };

export default CVDownloadLink;
