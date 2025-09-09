// App.js
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';

const HealthSummary = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Health data from the report
  const patientInfo = {
    name: "Shah",
    age: 28,
    gender: "Male",
    height: "163 cm",
    weight: "71 kg",
    score: "74/100"
  };

  const healthMetrics = {
    bodyStats: {
      bmi: { value: 26.87, unit: "Kg/m²", status: "Overweight", color: "#ea580c", bgColor: "#fff7ed", borderColor: "#fed7aa" },
      hydration: { value: 41.49, unit: "%", status: "Moderate Dehydrated", color: "#d97706", bgColor: "#fffbeb", borderColor: "#fde68a" },
      fat: { value: 21.79, unit: "%", status: "Normal", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" },
      boneMass: { value: 5.31, unit: "%", status: "Above Average", color: "#2563eb", bgColor: "#eff6ff", borderColor: "#bfdbfe" },
      muscle: { value: 53.1, unit: "%", status: "Normal", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" },
      visceralFat: { value: 6, unit: "%", status: "Normal", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" },
      metabolicAge: { value: 17, unit: "years", status: "Good", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" },
      bmr: { value: 1487.86, unit: "kcal", status: "Normal", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" }
    },
    vitals: {
      systolic: { value: 99, unit: "mmHg", status: "Mild Hypotension", color: "#d97706", bgColor: "#fffbeb", borderColor: "#fde68a" },
      diastolic: { value: 125, unit: "mmHg", status: "Stage 2 Hypertensive", color: "#dc2626", bgColor: "#fef2f2", borderColor: "#fecaca" },
      temperature: { value: 100.4, unit: "°F", status: "Hyperthermia", color: "#dc2626", bgColor: "#fef2f2", borderColor: "#fecaca" },
      pulse: { value: 98, unit: "bpm", status: "Normal", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" },
      oxygen: { value: 100, unit: "%", status: "Normal", color: "#16a34a", bgColor: "#f0fdf4", borderColor: "#bbf7d0" }
    }
  };

  const generateHealthSummary = () => {
    const concerns = [];
    const positives = [];
    const recommendations = [];

    // Analyze each metric
    if (healthMetrics.bodyStats.bmi.status === "Overweight") {
      concerns.push("You are currently overweight with a BMI of 26.87");
      recommendations.push("Consider consulting a dietician for weight management");
    }

    if (healthMetrics.bodyStats.hydration.status === "Moderate Dehydrated") {
      concerns.push("You are moderately dehydrated at 41.49%");
      recommendations.push("Increase water intake to 3-4 liters per day");
    }

    if (healthMetrics.vitals.diastolic.status === "Stage 2 Hypertensive") {
      concerns.push("Your diastolic blood pressure (125 mmHg) indicates Stage 2 Hypertension");
      recommendations.push("Immediate consultation with a physician is recommended for blood pressure management");
    }

    if (healthMetrics.vitals.temperature.status === "Hyperthermia") {
      concerns.push("You have an elevated body temperature of 100.4°F");
      recommendations.push("Monitor temperature and consult a doctor if fever persists");
    }

    if (healthMetrics.vitals.systolic.status === "Mild Hypotension") {
      concerns.push("Your systolic blood pressure (99 mmHg) is mildly low");
    }

    // Positive aspects
    if (healthMetrics.bodyStats.fat.status === "Normal") {
      positives.push("Your body fat percentage (21.79%) is within normal range");
    }

    if (healthMetrics.bodyStats.boneMass.status === "Above Average") {
      positives.push("Excellent bone mass at 5.31% - above average for your age");
    }

    if (healthMetrics.bodyStats.muscle.status === "Normal") {
      positives.push("Good muscle mass at 53.1%");
    }

    if (healthMetrics.bodyStats.metabolicAge.value < patientInfo.age) {
      positives.push("Your metabolic age (17 years) is younger than your actual age");
    }

    if (healthMetrics.vitals.pulse.status === "Normal") {
      positives.push("Heart rate is normal at 98 bpm");
    }

    if (healthMetrics.vitals.oxygen.status === "Normal") {
      positives.push("Perfect oxygen saturation at 100%");
    }

    return { concerns, positives, recommendations };
  };

  const healthAnalysis = generateHealthSummary();

  const getScoreColor = (score) => {
    if (score >= 80) return "#16a34a";
    if (score >= 60) return "#d97706";
    return "#dc2626";
  };

  const MetricCard = ({ iconName, title, value, unit, status, color, bgColor }) => (
    <View style={[styles.metricCard, { backgroundColor: bgColor }]}>
      <View style={styles.metricHeader}>
        <View style={[styles.iconContainer, { backgroundColor: '#ffffff' }]}>
          <Icon name={iconName} size={18} color={color} />
        </View>
      </View>
      <View style={styles.metricContent}>
        <Text style={styles.metricTitle}>{title}</Text>
        <View style={styles.metricValueContainer}>
          <Text style={styles.metricValue}>{value}</Text>
          <Text style={styles.metricUnit}>{unit}</Text>
        </View>
        <Text style={[styles.metricStatus, { color }]}>{status}</Text>
      </View>
    </View>
  );

  const VitalCard = ({ iconName, title, value, unit, status, color, bgColor }) => (
    <View style={[styles.vitalCard, { backgroundColor: bgColor }]}>
      <View style={styles.vitalContent}>
        <View style={styles.vitalLeft}>
          <View style={[styles.iconContainer, { backgroundColor: '#ffffff' }]}>
            <Icon name={iconName} size={16} color={color} />
          </View>
          <View style={styles.vitalInfo}>
            <Text style={styles.vitalTitle}>{title}</Text>
            <Text style={[styles.vitalStatus, { color }]}>{status}</Text>
          </View>
        </View>
        <View style={styles.vitalRight}>
          <View style={styles.vitalValueContainer}>
            <Text style={styles.vitalValue}>{value}</Text>
            <Text style={styles.vitalUnit}>{unit}</Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderOverview = () => (
    <ScrollView style={styles.contentContainer}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Body Composition</Text>
        <View style={styles.metricsGrid}>
          <MetricCard
            iconName="activity"
            title="BMI"
            value={healthMetrics.bodyStats.bmi.value}
            unit={healthMetrics.bodyStats.bmi.unit}
            status={healthMetrics.bodyStats.bmi.status}
            color={healthMetrics.bodyStats.bmi.color}
            bgColor={healthMetrics.bodyStats.bmi.bgColor}
          />
          <MetricCard
            iconName="droplet"
            title="Hydration"
            value={healthMetrics.bodyStats.hydration.value}
            unit={healthMetrics.bodyStats.hydration.unit}
            status={healthMetrics.bodyStats.hydration.status}
            color={healthMetrics.bodyStats.hydration.color}
            bgColor={healthMetrics.bodyStats.hydration.bgColor}
          />
          <MetricCard
            iconName="heart"
            title="Body Fat"
            value={healthMetrics.bodyStats.fat.value}
            unit={healthMetrics.bodyStats.fat.unit}
            status={healthMetrics.bodyStats.fat.status}
            color={healthMetrics.bodyStats.fat.color}
            bgColor={healthMetrics.bodyStats.fat.bgColor}
          />
          <MetricCard
            iconName="shield"
            title="Bone Mass"
            value={healthMetrics.bodyStats.boneMass.value}
            unit={healthMetrics.bodyStats.boneMass.unit}
            status={healthMetrics.bodyStats.boneMass.status}
            color={healthMetrics.bodyStats.boneMass.color}
            bgColor={healthMetrics.bodyStats.boneMass.bgColor}
          />
          <MetricCard
            iconName="zap"
            title="Muscle Mass"
            value={healthMetrics.bodyStats.muscle.value}
            unit={healthMetrics.bodyStats.muscle.unit}
            status={healthMetrics.bodyStats.muscle.status}
            color={healthMetrics.bodyStats.muscle.color}
            bgColor={healthMetrics.bodyStats.muscle.bgColor}
          />
          <MetricCard
            iconName="activity"
            title="BMR"
            value={Math.round(healthMetrics.bodyStats.bmr.value)}
            unit={healthMetrics.bodyStats.bmr.unit}
            status={healthMetrics.bodyStats.bmr.status}
            color={healthMetrics.bodyStats.bmr.color}
            bgColor={healthMetrics.bodyStats.bmr.bgColor}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Additional Metrics</Text>
        <View style={styles.metricsGrid}>
          <MetricCard
            iconName="heart"
            title="Visceral Fat"
            value={healthMetrics.bodyStats.visceralFat.value}
            unit={healthMetrics.bodyStats.visceralFat.unit}
            status={healthMetrics.bodyStats.visceralFat.status}
            color={healthMetrics.bodyStats.visceralFat.color}
            bgColor={healthMetrics.bodyStats.visceralFat.bgColor}
          />
          <MetricCard
            iconName="zap"
            title="Metabolic Age"
            value={healthMetrics.bodyStats.metabolicAge.value}
            unit={healthMetrics.bodyStats.metabolicAge.unit}
            status={healthMetrics.bodyStats.metabolicAge.status}
            color={healthMetrics.bodyStats.metabolicAge.color}
            bgColor={healthMetrics.bodyStats.metabolicAge.bgColor}
          />
        </View>
      </View>
    </ScrollView>
  );

  const renderVitals = () => (
    <ScrollView style={styles.contentContainer}>
      <Text style={styles.sectionTitle}>Vital Signs</Text>
      <View style={styles.vitalsContainer}>
        <VitalCard
          iconName="heart"
          title="Blood Pressure"
          value={`${healthMetrics.vitals.systolic.value}/${healthMetrics.vitals.diastolic.value}`}
          unit="mmHg"
          status="Mixed Readings"
          color="#ea580c"
          bgColor="#fff7ed"
        />
        <VitalCard
          iconName="thermometer"
          title="Temperature"
          value={healthMetrics.vitals.temperature.value}
          unit={healthMetrics.vitals.temperature.unit}
          status={healthMetrics.vitals.temperature.status}
          color={healthMetrics.vitals.temperature.color}
          bgColor={healthMetrics.vitals.temperature.bgColor}
        />
        <VitalCard
          iconName="activity"
          title="Pulse Rate"
          value={healthMetrics.vitals.pulse.value}
          unit={healthMetrics.vitals.pulse.unit}
          status={healthMetrics.vitals.pulse.status}
          color={healthMetrics.vitals.pulse.color}
          bgColor={healthMetrics.vitals.pulse.bgColor}
        />
        <VitalCard
          iconName="wind"
          title="Oxygen Saturation"
          value={healthMetrics.vitals.oxygen.value}
          unit={healthMetrics.vitals.oxygen.unit}
          status={healthMetrics.vitals.oxygen.status}
          color={healthMetrics.vitals.oxygen.color}
          bgColor={healthMetrics.vitals.oxygen.bgColor}
        />
      </View>
    </ScrollView>
  );

  const renderSummary = () => (
    <ScrollView style={styles.contentContainer}>
      <View style={styles.summaryCard}>
        <View style={styles.summaryHeader}>
          <Icon name="heart" size={18} color="#2563eb" />
          <Text style={styles.summaryTitle}>Your Health Summary</Text>
        </View>
        
        <Text style={styles.summaryText}>
          Based on your comprehensive health assessment, here's an overview of your current health status:
        </Text>
        
        <View style={styles.overallAssessment}>
          <Text style={styles.assessmentTitle}>Overall Assessment:</Text>
          <Text style={styles.assessmentText}>
            Your health score of 74/100 indicates room for improvement. While you have several positive health markers, 
            there are some areas that require immediate attention, particularly your blood pressure and hydration levels.
          </Text>
        </View>
      </View>

      {/* Health Concerns */}
      {healthAnalysis.concerns.length > 0 && (
        <View style={[styles.summarySection, styles.concernsSection]}>
          <View style={styles.sectionHeader}>
            <Icon name="alert-triangle" size={18} color="#dc2626" />
            <Text style={[styles.sectionHeaderText, { color: '#dc2626' }]}>Areas of Concern</Text>
          </View>
          {healthAnalysis.concerns.map((concern, index) => (
            <View key={index} style={styles.listItem}>
              <View style={[styles.bullet, { backgroundColor: '#dc2626' }]} />
              <Text style={[styles.listText, { color: '#dc2626' }]}>{concern}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Positive Aspects */}
      {healthAnalysis.positives.length > 0 && (
        <View style={[styles.summarySection, styles.positivesSection]}>
          <View style={styles.sectionHeader}>
            <Icon name="check-circle" size={18} color="#16a34a" />
            <Text style={[styles.sectionHeaderText, { color: '#16a34a' }]}>Positive Health Markers</Text>
          </View>
          {healthAnalysis.positives.map((positive, index) => (
            <View key={index} style={styles.listItem}>
              <View style={[styles.bullet, { backgroundColor: '#16a34a' }]} />
              <Text style={[styles.listText, { color: '#16a34a' }]}>{positive}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Recommendations */}
      {healthAnalysis.recommendations.length > 0 && (
        <View style={[styles.summarySection, styles.recommendationsSection]}>
          <View style={styles.sectionHeader}>
            <Icon name="user" size={18} color="#2563eb" />
            <Text style={[styles.sectionHeaderText, { color: '#2563eb' }]}>Recommended Actions</Text>
          </View>
          {healthAnalysis.recommendations.map((recommendation, index) => (
            <View key={index} style={styles.listItem}>
              <View style={[styles.bullet, { backgroundColor: '#2563eb' }]} />
              <Text style={[styles.listText, { color: '#2563eb' }]}>{recommendation}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Priority Actions */}
      <View style={[styles.summarySection, styles.prioritySection]}>
        <View style={styles.sectionHeader}>
          <Icon name="alert-triangle" size={18} color="#ea580c" />
          <Text style={[styles.sectionHeaderText, { color: '#ea580c' }]}>Immediate Priority</Text>
        </View>
        <Text style={[styles.priorityText, { color: '#ea580c' }]}>
          Based on your results, these should be your immediate priorities:
        </Text>
        <View style={styles.listItem}>
          <View style={[styles.bullet, { backgroundColor: '#ea580c' }]} />
          <Text style={[styles.listText, { color: '#ea580c' }]}>
            <Text style={styles.boldText}>Urgent:</Text> Consult a physician about your high diastolic blood pressure (125 mmHg)
          </Text>
        </View>
        <View style={styles.listItem}>
          <View style={[styles.bullet, { backgroundColor: '#ea580c' }]} />
          <Text style={[styles.listText, { color: '#ea580c' }]}>
            <Text style={styles.boldText}>Monitor:</Text> Keep track of your elevated temperature (100.4°F)
          </Text>
        </View>
        <View style={styles.listItem}>
          <View style={[styles.bullet, { backgroundColor: '#ea580c' }]} />
          <Text style={[styles.listText, { color: '#ea580c' }]}>
            <Text style={styles.boldText}>Hydrate:</Text> Increase water intake to address moderate dehydration
          </Text>
        </View>
      </View>

      {/* Footer Note */}
      <View style={styles.footerNote}>
        <Text style={styles.footerText}>
          <Text style={styles.boldText}>Important:</Text> These results are for monitoring purposes only and should not be used for medical diagnosis. 
          Please consult with your healthcare provider for proper medical evaluation and treatment.
        </Text>
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1e40af" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.headerTitle}>Health Summary</Text>
            <Text style={styles.headerSubtitle}>Complete health overview</Text>
          </View>
          <View style={styles.headerRight}>
            <Text style={styles.scoreLabel}>Overall Score</Text>
            <Text style={[styles.scoreValue, { color: getScoreColor(74) }]}>
              {patientInfo.score}
            </Text>
          </View>
        </View>
        
        {/* Patient Info */}
        <View style={styles.patientInfo}>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Patient</Text>
              <Text style={styles.infoValue}>{patientInfo.name}, {patientInfo.age}y</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Gender</Text>
              <Text style={styles.infoValue}>{patientInfo.gender}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Height</Text>
              <Text style={styles.infoValue}>{patientInfo.height}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Weight</Text>
              <Text style={styles.infoValue}>{patientInfo.weight}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <View style={styles.tabNavigation}>
          <TouchableOpacity
            onPress={() => setActiveTab('overview')}
            style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
          >
            <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
              Overview
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('vitals')}
            style={[styles.tab, activeTab === 'vitals' && styles.activeTab]}
          >
            <Text style={[styles.tabText, activeTab === 'vitals' && styles.activeTabText]}>
              Vitals
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('summary')}
            style={[styles.tab, activeTab === 'summary' && styles.activeTab]}
          >
            <Text style={[styles.tabText, activeTab === 'summary' && styles.activeTabText]}>
              Summary
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'vitals' && renderVitals()}
        {activeTab === 'summary' && renderSummary()}
      </View>

      {/* Alert Banner */}
      <View style={styles.alertBanner}>
        <View style={styles.alertContent}>
          <View style={styles.alertIcon}>
            <Icon name="heart" size={16} color="#dc2626" />
          </View>
          <View style={styles.alertText}>
            <Text style={styles.alertTitle}>Attention Required</Text>
            <Text style={styles.alertDescription}>
              High diastolic pressure and elevated temperature detected. Please consult your healthcare provider.
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#bfdbfe',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  scoreLabel: {
    fontSize: 12,
    color: '#bfdbfe',
    marginBottom: 4,
  },
  scoreValue: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  patientInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  infoItem: {
    width: '50%',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 12,
    color: '#bfdbfe',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  tabContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  tabNavigation: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#2563eb',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  activeTabText: {
    color: '#ffffff',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  metricCard: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  metricCardInner: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    padding: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  metricContent: {
    paddingTop: 8,
  },
  metricTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  metricValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  metricUnit: {
    fontSize: 12,
    color: '#6b7280',
    marginLeft: 4,
  },
  metricStatus: {
    fontSize: 10,
    fontWeight: '500',
  },
  vitalsContainer: {
    gap: 12,
  },
  vitalCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    marginBottom: 8,
  },
  vitalContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  vitalLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  vitalInfo: {
    marginLeft: 12,
  },
  vitalTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 2,
  },
  vitalStatus: {
    fontSize: 10,
    fontWeight: '500',
  },
  vitalRight: {
    alignItems: 'flex-end',
  },
  vitalValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  vitalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  vitalUnit: {
    fontSize: 10,
    color: '#6b7280',
    marginLeft: 4,
  },
  summaryCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1f2937',
    marginLeft: 8,
  },
  summaryText: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  overallAssessment: {
    backgroundColor: '#eff6ff',
    borderLeftWidth: 4,
    borderLeftColor: '#3b82f6',
    padding: 16,
  },
  assessmentTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 8,
  },
  assessmentText: {
    fontSize: 14,
    color: '#1e40af',
    lineHeight: 20,
  },
  summarySection: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
  },
  concernsSection: {
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
  },
  positivesSection: {
    backgroundColor: '#f0fdf4',
    borderColor: '#bbf7d0',
  },
  recommendationsSection: {
    backgroundColor: '#eff6ff',
    borderColor: '#bfdbfe',
  },
  prioritySection: {
    backgroundColor: '#fff7ed',
    borderColor: '#fed7aa',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingRight: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 8,
    marginRight: 12,
    flexShrink: 0,
  },
  listText: {
    fontSize: 13,
    lineHeight: 18,
    flex: 1,
  },
  boldText: {
    fontWeight: '600',
  },
  priorityText: {
    fontSize: 13,
    marginBottom: 12,
    lineHeight: 18,
  },
  footerNote: {
    backgroundColor: '#f9fafb',
    borderColor: '#e5e7eb',
    borderWidth: 1,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 11,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 16,
  },
  alertBanner: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#fef2f2',
    borderColor: '#fecaca',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  alertContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  alertIcon: {
    backgroundColor: '#fee2e2',
    padding: 8,
    borderRadius: 8,
    marginRight: 12,
  },
  alertText: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#991b1b',
    marginBottom: 4,
  },
  alertDescription: {
    fontSize: 11,
    color: '#b91c1c',
    lineHeight: 16,
  },
});

export default HealthSummary;