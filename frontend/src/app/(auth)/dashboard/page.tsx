"use client"
import * as React from "react"
import { CollapsibleDeviceMenu } from "@/components/useComp/device/UseDeviceMenu"
import { SoundList } from "@/components/useComp/sound/UseSoundList"
import {type Sound} from "@/components/useComp/sound/UseSoundCard"
import {useDashboardContext} from "@/components/useComp/general/DashboardContext"
import { DialogSoundForm } from "@/components/useComp/sound/UseDialogSoundMenu"
import { SnsaIcon } from "@/components/useComp/general/SnsaIcon"

export default function Dashboard(){
    const [selectedSound, setSelectedSound] = React.useState<Sound | null>(null)
    const [soundDialogOpen, setSoundDialogOpen] = React.useState(false)
    const { selectedDevice, soundRefreshKey, refreshSounds } = useDashboardContext()
    function handleSoundClick(sound: Sound){
        setSelectedSound(sound)
        setSoundDialogOpen(true)
    }
    return(
        <div>
            <div className="flex flex-col items-center justify-center bg-primary text-primary-foreground p-4">
                <SnsaIcon className="mb-6 aspect-square w-[clamp(3.5rem,14vw,5.625rem)]" />
                <h1>SNSA Device</h1>
            </div>
            <CollapsibleDeviceMenu />
        <div className="p-2">

            {selectedDevice && (
        <DialogSoundForm
            open={soundDialogOpen}
            onOpenChange={(open) => {
            setSoundDialogOpen(open)

            if (!open) {
                setSelectedSound(null)
            }
            }}
            sound={selectedSound}
            deviceSerialNumber={selectedDevice.serial_number}
            onDeleteSuccess={() => {
            refreshSounds()
            setSelectedSound(null)
            }}
            onUpdateSuccess={() => {
            refreshSounds()
            setSelectedSound(null)
            }}
        />
        )}
                {selectedDevice ? (
                    <SoundList
                        deviceID={selectedDevice.id}
                        onSoundClick={handleSoundClick}
                        refreshKey={soundRefreshKey}
                    />
                ) : (
                    <p>Select a device to view its sounds.</p>
                )}
        </div>
        </div>
        
    )
}