const ProfileCard = () => {

    const profileData = {
        name: 'Jenni',
        bio: 'Software Engineer, loves React and cats.',
        imageUrl: '../public/daniel-akselrod-Anh_7h-j82k-unsplash.jpg',
        buttonText: 'Follow',
    };

    const styles = {
        card: {
            border: '1px solid #e0e0e0',
            borderRadius: '10px',
            padding: '20px',
            maxWidth: '300px',
            textAlign: 'center' as const,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            fontFamily: 'Arial, sans-serif',
        },

        image: {
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            objectFit: 'cover' as const,
            marginBottom: '15px',
        },

        name: {
            fontSize: '24px',
            color: '#ffffff',
            margin: '10px 0',
        },
        
        bio: {
            fontSize: '14px',
            color: '#dac4c4',
            lineHeight: '1.5',
            marginBottom: '20px',
        },

        button: {
            backgroundColor: '#75b5fa',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            fontSize: '16px',
            cursor: 'pointer',
        },
    };

    return (
        <div style={styles.card}>
            <img 
                src = {profileData.imageUrl}
                alt = {profileData.name}
                style = {styles.image}
            />

            <h2 style = {styles.name}>{profileData.name}</h2>
            <p style = {styles.bio}>{profileData.bio}</p>
            <button style = {styles.button}>
                {profileData.buttonText}
            </button>

        </div>
    );
};



export default ProfileCard;