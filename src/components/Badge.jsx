export default function Badge({label,value}){
    // in here we write our props that get their vlue from parent "App.jsx"
    return(
        <div>
            <div>{label}</div>
            <div>{value}</div>
        </div>
        
    )
}