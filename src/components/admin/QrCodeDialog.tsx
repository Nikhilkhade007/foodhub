"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Copy } from "lucide-react";

type QrCodeDialogProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  tableId: number | null;
};

export function QrCodeDialog({
  isOpen,
  setIsOpen,
  tableId,
}: QrCodeDialogProps) {
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");

  useEffect(() => {
    if (isOpen && tableId) {
      const origin =
        typeof window !== "undefined" ? window.location.origin : "";
      const url = `${origin}/table/${tableId}`;
      setGeneratedUrl(url);
      setQrCodeUrl(
        `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
          url,
        )}`,
      );
    } else {
      setGeneratedUrl("");
      setQrCodeUrl("");
    }
  }, [isOpen, tableId]);

  const handleCopy = () => {
    if (!generatedUrl) return;
    navigator.clipboard.writeText(generatedUrl);
    toast("URL Copied!", {
      description: "The URL has been copied to your clipboard.",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline">
            QR Code for Table {tableId}
          </DialogTitle>
          <DialogDescription>
            Scan this code with a mobile device to start an order for this
            table.
          </DialogDescription>
        </DialogHeader>
        {generatedUrl && qrCodeUrl && (
          <div className="space-y-4 pt-4 text-center">
            <div className="flex justify-center">
              <Image
                src={qrCodeUrl}
                alt={`QR Code for table ${tableId}`}
                width={250}
                height={250}
                unoptimized
              />
            </div>
            <div className="relative">
              <Input
                value={generatedUrl}
                readOnly
                className="pr-10 text-center"
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={handleCopy}
              >
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
