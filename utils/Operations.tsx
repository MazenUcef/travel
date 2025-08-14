

export const formatDateForAPI = (date: Date | string): string => {
    let dateObj: Date;
    if (typeof date === 'string') {
        dateObj = new Date(date);
    } else {
        dateObj = date;
    }
    if (!dateObj || isNaN(dateObj.getTime())) {
        console.warn('Invalid date provided, returning current date');
        dateObj = new Date();
    }
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const formatVoucherID = (text: string) => {
    const numbersOnly = text.replace(/[^0-9]/g, '');
    return numbersOnly.replace(/(\d{3})(?=\d)/g, '$1 ').trim();
};

export const getAlphabetLetter = (index: number) => {
    return String.fromCharCode(97 + index);
};

export const formatGuests = (guests: { age: number }[]) => {
    if (!guests || !Array.isArray(guests)) return "0 adults, 0 children";
    const adults = guests.filter((guest) => guest.age >= 18).length;
    const children = guests.filter((guest) => guest.age < 18).length;
    return `${adults} adult${adults !== 1 ? "s" : ""}, ${children} child${children !== 1 ? "ren" : ""}`;
};







export const formatTimeDifference = (date: string): string => {
    const now = new Date();
    const reviewDate = new Date(date);
    const diffMs = now.getTime() - reviewDate.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffYears > 0) {
        return `${diffYears} year${diffYears > 1 ? "s" : ""} ago`;
    }
    if (diffMonths > 0) {
        return `${diffMonths} month${diffMonths > 1 ? "s" : ""} ago`;
    }
    if (diffDays > 0) {
        return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
    }
    if (diffHours > 0) {
        return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
    }
    if (diffMinutes > 0) {
        return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
    }
    return "just now";
};


