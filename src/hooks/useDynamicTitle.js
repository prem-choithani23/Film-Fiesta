import { useEffect } from 'react'

const useDynamicTitle = (title, defaultTitle='FilmFiesta') => {
    useEffect(() => {
        document.title = title;

        return(()=> {
            document.title = defaultTitle;
        })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [title]);

    return null;
}

export default useDynamicTitle