export const formatDate = (dateStr: string) : string => {
    const dateObj = new Date(dateStr)
    const options : Intl.DateTimeFormatOptions = {
        weekday: 'long',
        year: 'numeric',
        month : 'long',
        day: 'numeric'
    }

    return new Intl.DateTimeFormat('es-MX', options).format(dateObj)
    
}