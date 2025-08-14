import { useTranslation } from 'react-i18next';
import { Button, View } from 'react-native';

export function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    return (
        <View>
            <Button title="English" onPress={() => changeLanguage('en')} />
            <Button title="Polish" onPress={() => changeLanguage('pl')} />
            <Button title="Czech" onPress={() => changeLanguage('cz')} />
        </View>
    );
}