
'use client'
import MainLayout from "./mainLayout"

export default function ClientLayoutProvider({ children }: { children: React.ReactNode }) {

    return (
        <MainLayout>
            {children}
        </MainLayout>
    )
}

