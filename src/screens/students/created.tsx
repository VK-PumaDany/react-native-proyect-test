import { View, Text, TextInput, StyleSheet } from 'react-native';
import { stylesTypography } from '../../styles/typography';
import { stylesForm } from '../../styles/form';
import { PressableUi } from '../../components/ui/PressableUi';
import { colors } from '../../styles/colors';
import { useState } from 'react';

type StudentsInfo = {
  id: number;
  name: string;
  lastname: string;
};

function ScreenStudentsCreate() {
  const [students, setStudents] = useState<Partial<StudentsInfo>[]>([]);
  const [student, setStudent] = useState<Partial<StudentsInfo> | null>(null);

  return (
    <View style={styles.content}>
      <Text style={stylesTypography.title}>Regitrar Estudiantes</Text>
      <View style={styles.form}>
        <View style={styles.wrapInput}>
          <Text style={stylesTypography.text}>
            Ingrese el nombre del estudiante:
          </Text>
          <TextInput
            style={stylesForm.input}
            placeholder="Nombre"
            value={student?.name ?? ''}
            onChangeText={name => setStudent({ lastname: student?.lastname, name })}
          />
        </View>
        <View style={styles.wrapInput}>
          <Text style={stylesTypography.text}>
            Ingrese el apellido del estudiante:
          </Text>
          <TextInput
            style={stylesForm.input}
            placeholder="Apellido"
            value={student?.lastname ?? ''}
            onChangeText={lastname =>
              setStudent({ lastname, name: student?.name })
            }
          />
        </View>
        <PressableUi
          style={styles.buttonCreate}
          onPress={() => {
            if (!student) return;
            const id = (students?.[students.length - 1]?.id ?? 0) + 1;
            setStudents(prev => [...prev, { ...student, id }]);
            setStudent(null);
          }}
        >
          <Text style={stylesTypography.text}>Crear</Text>
        </PressableUi>
      </View>
      <Text style={stylesTypography.title}>Estudiantes</Text>
      {students?.map(({ id, name, lastname }) => {
        return (
          <Text key={id}>
            {name + ' '} {lastname}
          </Text>
        );
      })}
    </View>
  );
}

export default ScreenStudentsCreate;

const styles = StyleSheet.create({
  content: {
    gap: 8,
  },
  form: {
    paddingVertical: 8,
    gap: 12,
  },
  wrapInput: {
    gap: 4,
  },
  buttonCreate: {
    marginLeft: 'auto',
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: colors.titleGreenDark,
  },
});
