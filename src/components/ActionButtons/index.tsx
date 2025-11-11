/**
 * Action Buttons Component - Poker action buttons (Fold, Check, Call, Raise, etc.)
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, TextInput } from 'react-native';
import { Action } from '../../types';
import { COLORS } from '../../utils/Constants';

interface ActionButtonsProps {
  availableActions: Action[];
  amountToCall: number;
  minRaise: number;
  maxRaise: number;
  pot: number;
  onAction: (action: Action, amount?: number) => void;
  disabled?: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  availableActions,
  amountToCall,
  minRaise,
  maxRaise,
  pot,
  onAction,
  disabled = false,
}) => {
  const [showRaiseModal, setShowRaiseModal] = useState(false);
  const [raiseAmount, setRaiseAmount] = useState(minRaise.toString());

  const handleAction = (action: Action) => {
    if (disabled) return;

    if (action === 'raise') {
      setShowRaiseModal(true);
    } else {
      onAction(action);
    }
  };

  const handleRaiseConfirm = () => {
    const amount = parseInt(raiseAmount, 10);
    if (amount >= minRaise && amount <= maxRaise) {
      onAction('raise', amount);
      setShowRaiseModal(false);
    }
  };

  const setRaisePreset = (multiplier: number) => {
    const amount = Math.min(Math.floor(pot * multiplier), maxRaise);
    setRaiseAmount(Math.max(amount, minRaise).toString());
  };

  const renderButton = (action: Action) => {
    let label = action.charAt(0).toUpperCase() + action.slice(1);
    let color = COLORS.INFO_ACTION;

    switch (action) {
      case 'fold':
        color = COLORS.DANGER_ACTION;
        break;
      case 'check':
        label = 'Check';
        color = COLORS.STRONG_ACTION;
        break;
      case 'call':
        label = `Call $${amountToCall}`;
        color = COLORS.CAUTION_ACTION;
        break;
      case 'raise':
        label = 'Raise';
        color = COLORS.STRONG_ACTION;
        break;
      case 'bet':
        label = 'Bet';
        color = COLORS.STRONG_ACTION;
        break;
      case 'all-in':
        label = 'All-In';
        color = COLORS.DANGER_ACTION;
        break;
    }

    return (
      <TouchableOpacity
        key={action}
        style={[styles.actionButton, { backgroundColor: color, opacity: disabled ? 0.5 : 1 }]}
        onPress={() => handleAction(action)}
        disabled={disabled}
      >
        <Text style={styles.actionButtonText}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>
        {availableActions.map(action => renderButton(action))}
      </View>

      <Modal
        visible={showRaiseModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowRaiseModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Raise Amount</Text>

            <View style={styles.raisePresets}>
              <TouchableOpacity
                style={styles.presetButton}
                onPress={() => setRaiseAmount(minRaise.toString())}
              >
                <Text style={styles.presetButtonText}>Min (${minRaise})</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.presetButton}
                onPress={() => setRaisePreset(0.5)}
              >
                <Text style={styles.presetButtonText}>1/2 Pot</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.presetButton}
                onPress={() => setRaisePreset(1)}
              >
                <Text style={styles.presetButtonText}>Pot</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.presetButton}
                onPress={() => setRaiseAmount(maxRaise.toString())}
              >
                <Text style={styles.presetButtonText}>All-In</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.raiseInput}
              value={raiseAmount}
              onChangeText={setRaiseAmount}
              keyboardType="numeric"
              placeholder="Enter amount"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowRaiseModal(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.confirmButton]}
                onPress={handleRaiseConfirm}
              >
                <Text style={styles.modalButtonText}>Raise</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  actionButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    margin: 4,
    minWidth: 80,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    width: '85%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  raisePresets: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  presetButton: {
    backgroundColor: COLORS.INFO_ACTION,
    padding: 10,
    borderRadius: 6,
    flex: 1,
    marginHorizontal: 2,
    alignItems: 'center',
  },
  presetButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  raiseInput: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    marginBottom: 15,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.DANGER_ACTION,
  },
  confirmButton: {
    backgroundColor: COLORS.STRONG_ACTION,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
