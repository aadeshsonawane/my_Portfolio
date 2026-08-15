export default function OverlayMenu ({isOpen , onClose}) {
    if(!isOpen) return null;
    return(
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40">
            
        </div>
    )
}