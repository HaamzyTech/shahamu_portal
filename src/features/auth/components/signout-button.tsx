import { Button } from "#/components/ui/button";
import { Spinner } from "#/components/ui/spinner";
import { useNavigate } from "@tanstack/react-router";
import { getSession, signOut } from "../services/authentication-service";
import { useState } from "react";
import { toast } from "sonner";

export default function SignOutButton({title,...props}:{title:string}) {
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
    const navigate = useNavigate();
    
    const logoutUser = async ()=> {

        const session = await getSession();

        if(session){
            setIsSubmitting(true)
            await signOut()
            toast.success("You signed out")
            await navigate({
                to:"/",
                replace: true
            })
        }else{
            toast.error("Invalid request")
        }
    }

    return (
        <Button
            variant={"outline"}
            onClick={logoutUser}
            {...props}
        >
            {title}
            {isSubmitting && <Spinner /> }
        </Button>
    )
}