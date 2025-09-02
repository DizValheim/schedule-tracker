import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  scrollViewContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  dayContainer: {
    marginBottom: 25,
  },
  todayContainer: {
    // Optional: add a subtle indicator for the whole day block
  },
  dayHeader: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 15,
    textTransform: 'capitalize',
  },
  classCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  timeContainer: {
    width: '30%',
    paddingRight: 10,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  detailsContainer: {
    flex: 1,
    borderLeftWidth: 1,
    borderLeftColor: '#e5e7eb',
    paddingLeft: 15,
  },
  subjectText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subjectFullName: {
    fontSize: 13,
    marginTop: 2,
  },
  roomText: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 5,
  },
  noClassText: {
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 20,
    fontStyle: 'italic',
  },
});
