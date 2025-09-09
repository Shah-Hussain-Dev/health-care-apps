import { Platform, StyleSheet } from "react-native";

type HealthParametersProps = {
    gender: string;
    heightCm: number;
    weightKg: number;
}
export function calculateHealthParameters({ gender, heightCm, weightKg }: HealthParametersProps) {
  if (!gender || !heightCm || !weightKg) {
    throw new Error("All fields (gender, heightCm, weightKg) are required.");
  }

  const heightM = heightCm / 100;

  // 1. BMI
  const bmi = +(weightKg / (heightM * heightM)).toFixed(2);

  // 2. Ideal Body Weight (Devine Formula)
  let ibw;
  const heightInch = heightCm / 2.54;
  if (gender.toLowerCase() === 'male') {
    ibw = 50 + 2.3 * (heightInch - 60);
  } else {
    ibw = 45.5 + 2.3 * (heightInch - 60);
  }
  ibw = +ibw.toFixed(2);

  // 3. Body Fat % estimation using BMI (Navy method is better but needs waist/neck)
  let bodyFat;
  if (gender.toLowerCase() === 'male') {
    bodyFat = +(1.20 * bmi + 0.23 * 25 - 16.2).toFixed(2); // assuming average age = 25
  } else {
    bodyFat = +(1.20 * bmi + 0.23 * 25 - 5.4).toFixed(2);  // average age = 25
  }

  // 4. BMR (Mifflin-St Jeor Equation)
  let bmr;
  if (gender.toLowerCase() === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * 25 + 5; // assuming age = 25
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * 25 - 161; // assuming age = 25
  }
  bmr = +bmr.toFixed(2);

  return {
    bmi,
    ibw,
    bodyFatPercentage: bodyFat,
    bmr
  };
}


export const getShadowStyle = (isDarkMode: boolean) => {
  if (Platform.OS === 'ios') {
    return {
      shadowColor: isDarkMode ? '#ffffff' : '#000000',
      shadowOffset: {width: 0, height: 4},
      shadowOpacity: isDarkMode ? 0.1 : 0.15,
      shadowRadius: 8,
    };
  } else {
    return {
      elevation: 6,
      shadowColor: isDarkMode ? '#ffffff' : '#000000', // Android 12+ uses this
    };
  }
};

export const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    backgroundColor: '#fff',
    padding: 16,
  },
});