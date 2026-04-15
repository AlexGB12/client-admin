import { Navbar } from "./NavBar";
import { Sidebar } from "./Sidebar";
import { FieldsForm } from "../../../features/fields/components/FieldsForm";

export const DashboardContainer = () => {
    return (
        <div className="min-h-screen bg-gray-50
    fkex flex-col">
            {/* Navbar */}

            <Navbar />

            <div className="flex flex-1">
                {/* Sidebar*/}
                <Sidebar />

                <main className="flex-1 p-6">
                    {/*children */}
                    <FieldsForm />
                </main>
            </div>
        </div>
    );
}