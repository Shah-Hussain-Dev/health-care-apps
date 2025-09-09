import AsyncStorage from '@react-native-async-storage/async-storage';

const SYMPTOMS_KEY = 'symptoms';

export interface Symptom {
  id: string;
  name: string;
}

export const SymptomService = {
  // Create a new symptom
  addSymptom: async (symptom: Symptom) => {
    try {
      const existingSymptoms = await SymptomService.getSymptoms();
      const updatedSymptoms = existingSymptoms.concat(symptom);
      await AsyncStorage.setItem(SYMPTOMS_KEY, JSON.stringify(updatedSymptoms));
    } catch (error) {
      console.error('Error adding symptom:', error);
    }
  },

  // Get all symptoms
  getSymptoms: async (): Promise<Symptom[]> => {
    try {
      const storedSymptoms = await AsyncStorage.getItem(SYMPTOMS_KEY);
      return storedSymptoms ? JSON.parse(storedSymptoms) : [];
    } catch (error) {
      console.error('Error getting symptoms:', error);
      return [];
    }
  },

  // Update a symptom by ID
  updateSymptom: async (updatedSymptoms: Symptom[]) => {
    try {
      const existingSymptoms = await SymptomService.getSymptoms();
  
      updatedSymptoms.forEach(updatedSymptom => {
        const index = existingSymptoms.findIndex(symptom => symptom.id === updatedSymptom.id);
  
        if (index !== -1) {
          const newSymptoms = Object.keys(updatedSymptom).map(key => {
            if (!Object.keys(existingSymptoms[index]).includes(key)) {
              return key;
            }
            return null;
          }).filter(Boolean);
  
          if (newSymptoms.length > 0) {
            existingSymptoms[index] = { ...existingSymptoms[index], ...updatedSymptom };
          }
        }
      });
  
      await AsyncStorage.setItem(SYMPTOMS_KEY, JSON.stringify(existingSymptoms));
    } catch (error) {
      console.error('Error updating symptoms:', error);
      // Handle or rethrow the error based on your use case
      throw error;
    }
  },
  
  

  // Delete a symptom by ID
  deleteSymptom: async (id: string) => {
    try {
      const existingSymptoms = await SymptomService.getSymptoms();
      const updatedSymptoms = existingSymptoms.filter(symptom => symptom.id !== id);
      await AsyncStorage.setItem(SYMPTOMS_KEY, JSON.stringify(updatedSymptoms));
    } catch (error) {
      console.error('Error deleting symptom:', error);
    }
  },

  clearAllSymptoms: async () => {
    try {
      await AsyncStorage.removeItem(SYMPTOMS_KEY);
    } catch (error) {
      console.error('Error clearing symptoms:', error);
      throw error;
    }
  },
};




// const loadSymptoms = async () => {
//     const loadedSymptoms = await SymptomService.getSymptoms();
//     setSymptoms(loadedSymptoms);
//   };

//   const handleAddSymptom = async () => {
//     const newSymptom: Symptom = {
//       id: Date.now().toString(),
//       name: newSymptomName,
//     };

//     await SymptomService.addSymptom(newSymptom);
//     setNewSymptomName('');
//     loadSymptoms();
//   };

//   const handleUpdateSymptom = async (id: string, updatedSymptom: Symptom) => {
//     await SymptomService.updateSymptom(id, updatedSymptom);
//     loadSymptoms();
//   };

//   const handleDeleteSymptom = async (id: string) => {
//     await SymptomService.deleteSymptom(id);
//     loadSymptoms();
//   };