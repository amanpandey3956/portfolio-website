import { Download, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const resume = "/Aman-Pandey-Resume.pdf";

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResumeModal({ open, onOpenChange }: ResumeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90%] max-w-sm rounded-2xl gap-6 bg-card p-8">
        <DialogHeader className="items-center">
          <img src="/projects/myimg.webp" alt="" className="size-20 rounded-full object-cover mb-3" />
          <DialogTitle className="text-2xl tracking-tight">Aman Pandey</DialogTitle>
          <DialogDescription>DevOps Engineer · Resume</DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3">
          <a
            className="action action-primary"
            href={resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOpenChange(false)}
          >
            View resume <ArrowUpRight size={18} />
          </a>
          <a
            className="action action-secondary"
            href={resume}
            download="Aman-Pandey-DevOps-Resume.pdf"
            onClick={() => onOpenChange(false)}
          >
            Download PDF <Download size={17} />
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
