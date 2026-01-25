"use client"

import { useEffect, useRef, useState } from "react"
import { Html5QrcodeScanner } from "html5-qrcode"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface QRScannerProps {
    onScan: (data: string) => void
    onClose: () => void
}

export function QRScanner({ onScan, onClose }: QRScannerProps) {
    const [error, setError] = useState<string | null>(null)
    const [scanning, setScanning] = useState(true)
    const scannerRef = useRef<Html5QrcodeScanner | null>(null)

    useEffect(() => {
        // Initialize scanner
        // The element ID must match the div ID below
        const scannerId = "html5qr-code-full-region"

        // Safety check if element exists
        if (!document.getElementById(scannerId)) return

        try {
            const scanner = new Html5QrcodeScanner(
                scannerId,
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0,
                    showTorchButtonIfSupported: true
                },
        /* verbose= */ false
            )

            scanner.render(
                (decodedText) => {
                    // Success callback
                    setScanning(false)
                    scanner.clear().then(() => {
                        onScan(decodedText)
                    }).catch(console.error)
                },
                (errorMessage) => {
                    // Error callback (scan failure which is common during scanning)
                    // We generally ignore this unless it's critical
                }
            )

            scannerRef.current = scanner
        } catch (err) {
            console.error("Scanner init error:", err)
            setError("Failed to initialize camera. Please ensure camera permissions are granted.")
        }

        return () => {
            // Cleanup
            if (scannerRef.current) {
                scannerRef.current.clear().catch(console.error)
            }
        }
    }, [onScan])

    return (
        <div className="flex flex-col items-center w-full">
            {error ? (
                <div className="text-destructive mb-4">{error}</div>
            ) : (
                <div id="html5qr-code-full-region" className="w-full max-w-sm overflow-hidden rounded-lg border bg-black shadow-inner" />
            )}

            <div className="mt-4 flex gap-2 w-full justify-center">
                <Button variant="outline" onClick={onClose} className="w-full max-w-sm">
                    Cancel Scanning
                </Button>
            </div>

            <p className="text-xs text-muted-foreground mt-2 text-center">
                Point your camera at the owner's QR code to verify return.
            </p>
        </div>
    )
}
