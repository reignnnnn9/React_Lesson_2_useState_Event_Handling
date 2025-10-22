
// Static Component, State never changes
const WelcomeMessage = ({name}) => {

    return(
        <div>
            <h1>Hello {name}!</h1>
        </div>
    )
}

export default WelcomeMessage;