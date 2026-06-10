import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/hooks/useToast'

interface CopyButtonProps {
  text: string
  label?: string
  successMessage?: string
}

export function CopyButton({
  text,
  label = 'Copy',
  successMessage = 'Copied to clipboard',
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const { showToast } = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      showToast(successMessage)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('Failed to copy', 'error')
    }
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => void handleCopy()}
      aria-label={copied ? 'Copied' : label}
    >
      {copied ? (
        <Check className="h-4 w-4 text-bepay-success" aria-hidden />
      ) : (
        <Copy className="h-4 w-4" aria-hidden />
      )}
      {copied ? 'Copied' : label}
    </Button>
  )
}
