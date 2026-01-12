export const theme = {
    colors: {
        background: '#FAFAFA', // Very soft off-white
        card: '#FFFFFF',
        text: {
            primary: '#1A1A1A',
            secondary: '#666666',
        },
        primary: '#1A1A1A',
        accent: '#FF4B4B', // Red for favorite
        border: '#E0E0E0',
    },
    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
        xxl: 48,
    },
    borderRadius: {
        s: 8,
        m: 16,
        l: 24,
    },
    shadows: {
        card: {
            shadowColor: '#000',
            shadowOffset: {
                width: 0,
                height: 4,
            },
            shadowOpacity: 0.08,
            shadowRadius: 12,
            elevation: 5,
        },
    },
    typography: {
        heading: {
            fontSize: 24,
            fontWeight: '600' as '600',
            fontFamily: 'System',
        },
        quote: {
            fontSize: 28,
            fontWeight: '400' as '400',
            // serif is harder to guarantee on RN without custom fonts, but we can try platforms specifics or default to system
            fontFamily: 'System',
        },
        author: {
            fontSize: 16,
            fontWeight: '500' as '500',
            fontFamily: 'System',
            color: '#666666',
        },
    },
};
