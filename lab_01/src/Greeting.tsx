const Greeting = () => {
    const currentDate = new Date();
    const currentHour = currentDate.getHours();

    let greetingText = '';
    let greetingColor = '';

    if (currentHour >= 6 && currentHour < 12) { 
        greetingText = 'Good morning';
        greetingColor = 'orange';
    } else if (currentHour >= 12 && currentHour < 18) {
        greetingText = 'Good Afternoon';
        greetingColor = 'blue';
    } else {
        greetingText = 'Good Evening';
        greetingColor = 'darkblue';
    };

    const styles = {
        container: {
            padding: '30px',
            borderRadius: '10px',
            backgroundColor: 'white',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            textAlign: 'center' as const,
            maxWidth: '400px',
            margin: '20px auto',
        },

        greeting: {
            fontSize: '48px',
            color: greetingColor,
            margin: '20px 0',
            transition: 'color 0.5s ease',
        },

        timeInfo: {
            fontSize: '18px',
            color: '#666',
            marginBottom: '10px',
        },

        hourInfo: {
            fontSize: '14px',
            color: '#999',        
        },
    };

    return (
        <div style = {styles.container}>
            <h1 style = {styles.greeting}>
                {greetingText}
            </h1>
        </div>
    );
};

export default Greeting;