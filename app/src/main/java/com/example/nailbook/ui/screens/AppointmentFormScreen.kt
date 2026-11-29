package com.example.nailbook.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import com.example.nailbook.data.Appointment
import com.example.nailbook.data.NailService
import java.time.LocalDate
import java.time.format.DateTimeFormatter
import java.time.format.ResolverStyle

@Composable
fun AppointmentFormScreen(
    existingAppointment: Appointment? = null,
    onSave: (Appointment) -> Unit,
    onCancel: () -> Unit,
    modifier: Modifier = Modifier
) {
    val isEditing = existingAppointment != null

    // What the user typed. rememberSaveable keeps it if the phone is rotated.
    var clientName by rememberSaveable(existingAppointment?.id) {
        mutableStateOf(existingAppointment?.clientName ?: "")
    }
    var phone by rememberSaveable(existingAppointment?.id) {
        mutableStateOf(existingAppointment?.phone ?: "")
    }
    var serviceName by rememberSaveable(existingAppointment?.id) {
        mutableStateOf(existingAppointment?.service?.name ?: "")
    }
    var date by rememberSaveable(existingAppointment?.id) {
        mutableStateOf(existingAppointment?.date ?: "")
    }
    var time by rememberSaveable(existingAppointment?.id) {
        mutableStateOf(existingAppointment?.time ?: "")
    }
    var notes by rememberSaveable(existingAppointment?.id) {
        mutableStateOf(existingAppointment?.notes ?: "")
    }
    var serviceMenuOpen by rememberSaveable { mutableStateOf(false) }

    // Errors only show after the user pressed Save once
    var attemptedSave by rememberSaveable(existingAppointment?.id) { mutableStateOf(false) }

    // Validation
    val selectedService = NailService.entries.find { it.name == serviceName }
    val nameInvalid = clientName.isBlank()
    val phoneInvalid = phone.count { it.isDigit() } < 9
    val serviceInvalid = selectedService == null
    val dateInvalid = !isValidDate(date.trim())
    val timeInvalid = !isValidTime(time.trim())

    Column(
        modifier = modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text(
            text = if (isEditing) "Edit appointment" else "New appointment",
            style = MaterialTheme.typography.headlineMedium
        )

        OutlinedTextField(
            value = clientName,
            onValueChange = { clientName = it },
            label = { Text("Client name") },
            singleLine = true,
            isError = attemptedSave && nameInvalid,
            supportingText = {
                if (attemptedSave && nameInvalid) Text("Client name is required")
            },
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = phone,
            onValueChange = { phone = it },
            label = { Text("Phone number") },
            singleLine = true,
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone),
            isError = attemptedSave && phoneInvalid,
            supportingText = {
                if (attemptedSave && phoneInvalid) Text("Enter a valid phone number (at least 9 digits)")
            },
            modifier = Modifier.fillMaxWidth()
        )

        // Service dropdown
        Text(text = "Service", style = MaterialTheme.typography.labelLarge)
        Box {
            OutlinedButton(
                onClick = { serviceMenuOpen = true },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(selectedService?.label ?: "Select a service")
            }
            DropdownMenu(
                expanded = serviceMenuOpen,
                onDismissRequest = { serviceMenuOpen = false }
            ) {
                NailService.entries.forEach { option ->
                    DropdownMenuItem(
                        text = { Text(option.label) },
                        onClick = {
                            serviceName = option.name
                            serviceMenuOpen = false
                        }
                    )
                }
            }
        }
        if (attemptedSave && serviceInvalid) {
            Text(
                text = "Please select a service",
                color = MaterialTheme.colorScheme.error,
                style = MaterialTheme.typography.bodySmall
            )
        }

        OutlinedTextField(
            value = date,
            onValueChange = { date = it },
            label = { Text("Date (dd.MM.yyyy)") },
            singleLine = true,
            isError = attemptedSave && dateInvalid,
            supportingText = {
                if (attemptedSave && dateInvalid) Text("Use the format dd.MM.yyyy, e.g. 12.11.2026")
            },
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = time,
            onValueChange = { time = it },
            label = { Text("Time (HH:mm)") },
            singleLine = true,
            isError = attemptedSave && timeInvalid,
            supportingText = {
                if (attemptedSave && timeInvalid) Text("Use the format HH:mm, e.g. 15:30")
            },
            modifier = Modifier.fillMaxWidth()
        )

        OutlinedTextField(
            value = notes,
            onValueChange = { notes = it },
            label = { Text("Notes (optional)") },
            minLines = 3,
            modifier = Modifier.fillMaxWidth()
        )

        Button(
            onClick = {
                attemptedSave = true

                if (!nameInvalid && !phoneInvalid && !serviceInvalid && !dateInvalid && !timeInvalid) {
                    val validService = selectedService!!

                    val appointment = if (existingAppointment != null) {
                        // keep the same id so we know which appointment was changed
                        existingAppointment.copy(
                            clientName = clientName.trim(),
                            phone = phone.trim(),
                            service = validService,
                            date = date.trim(),
                            time = time.trim(),
                            notes = notes.trim()
                        )
                    } else {
                        Appointment(
                            clientName = clientName.trim(),
                            phone = phone.trim(),
                            service = validService,
                            date = date.trim(),
                            time = time.trim(),
                            notes = notes.trim()
                        )
                    }
                    onSave(appointment)
                }
            },
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(if (isEditing) "Save changes" else "Create appointment")
        }

        TextButton(
            onClick = onCancel,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text("Cancel")
        }
    }
}

private fun isValidDate(text: String): Boolean {
    return try {
        val formatter = DateTimeFormatter.ofPattern("d.M.uuuu")
            .withResolverStyle(ResolverStyle.STRICT)
        LocalDate.parse(text, formatter)
        true
    } catch (e: Exception) {
        false
    }
}

private fun isValidTime(text: String): Boolean {
    return Regex("^([01]?\\d|2[0-3]):[0-5]\\d$").matches(text)
}