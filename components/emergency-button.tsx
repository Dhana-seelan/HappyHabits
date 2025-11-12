"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { AlertTriangle, Phone, MessageCircle, Heart, Headphones } from "lucide-react"

export function EmergencyButton() {
  const [isOpen, setIsOpen] = useState(false)

  const emergencyResources = [
    {
      name: "National Suicide Prevention Lifeline",
      number: "988",
      description: "24/7 crisis support",
      icon: Phone,
    },
    {
      name: "Crisis Text Line",
      number: "Text HOME to 741741",
      description: "Free 24/7 crisis support via text",
      icon: MessageCircle,
    },
    {
      name: "SAMHSA National Helpline",
      number: "1-800-662-4357",
      description: "Mental health and substance abuse",
      icon: Headphones,
    },
  ]

  const breathingExercise = () => {
    // Simple breathing exercise guidance
    alert("Take a deep breath in for 4 counts... Hold for 4... Breathe out for 6... Repeat.")
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="destructive" size="sm" className="fixed bottom-4 right-4 z-50 bg-red-500 hover:bg-red-600">
          <AlertTriangle className="h-4 w-4 mr-2" />
          SOS
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-red-500" />
            <span>You're Not Alone</span>
          </DialogTitle>
          <DialogDescription>
            If you're in crisis or need immediate support, these resources are here to help.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-3">
            {emergencyResources.map((resource, index) => (
              <Card key={index} className="border-red-200">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <resource.icon className="h-5 w-5 text-red-500" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm">{resource.name}</h3>
                      <p className="text-lg font-bold text-red-600">{resource.number}</p>
                      <p className="text-xs text-gray-600">{resource.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Quick Relief</h3>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={breathingExercise}>
                Breathing Exercise
              </Button>
              <Button variant="outline" size="sm">
                Guided Meditation
              </Button>
            </div>
          </div>

          <div className="text-center text-sm text-gray-600">
            <p>Remember: This is temporary. You matter. Help is available.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
