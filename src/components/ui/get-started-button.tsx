import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export function GetStartedButton() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const handleClick = () => {
    if (user && profile) {
      if (profile.role === 'ngo') navigate('/ngo-dashboard');
      else if (profile.role === 'volunteer') navigate('/volunteer-dashboard');
      else if (profile.role === 'pending') navigate('/role-selection');
    } else {
      navigate('/login');
    }
  };

  return (
    <Button 
      className="group relative overflow-hidden" 
      size="lg"
      onClick={handleClick}
    >
      <span className="mr-8 transition-opacity duration-500 group-hover:opacity-0">
        Get Started
      </span>
      <i className="absolute right-1 top-1 bottom-1 rounded-sm z-10 grid w-1/4 place-items-center transition-all duration-500 bg-primary-foreground/15 group-hover:w-[calc(100%-0.5rem)] group-active:scale-95 text-black-500">
        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </i>
    </Button>
  );
}
