package com.example.nailbook

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.nailbook.ui.AppointmentViewModel
import com.example.nailbook.ui.screens.AppointmentDetailScreen
import com.example.nailbook.ui.screens.AppointmentFormScreen
import com.example.nailbook.ui.screens.AppointmentListScreen
import com.example.nailbook.ui.theme.NailBookTheme

class MainActivity : ComponentActivity() {

    // One ViewModel for the whole app: it keeps the data when the phone rotates
    private val viewModel: AppointmentViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        setContent {
            NailBookTheme {
                val navController = rememberNavController()

                // A Box stacks things on top of each other: first the image, then the app
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(MaterialTheme.colorScheme.background)
                ) {

                    // The background image. It is drawn first, so everything else is on top.
                    Image(
                        painter = painterResource(id = R.drawable.background),
                        contentDescription = null,
                        contentScale = ContentScale.Crop,
                        alpha = 0.4f, // 1f = full image, 0f = invisible. Try other values!
                        modifier = Modifier.fillMaxSize()
                    )

                    // containerColor = Transparent lets the image show through the screen
                    Scaffold(
                        modifier = Modifier.fillMaxSize(),
                        containerColor = Color.Transparent
                    ) { innerPadding ->

                        NavHost(
                            navController = navController,
                            startDestination = "appointments",
                            modifier = Modifier.padding(innerPadding)
                        ) {

                            // READ (list)
                            composable("appointments") {
                                AppointmentListScreen(
                                    appointments = viewModel.appointments,
                                    onCreateClick = { navController.navigate("create") },
                                    onAppointmentClick = { id -> navController.navigate("detail/$id") }
                                )
                            }

                            // READ (one) + buttons for UPDATE and DELETE
                            composable("detail/{id}") { backStackEntry ->
                                val id = backStackEntry.arguments?.getString("id")
                                val appointment = id?.let { viewModel.getAppointment(it) }

                                if (appointment != null) {
                                    AppointmentDetailScreen(
                                        appointment = appointment,
                                        onEditClick = { navController.navigate("edit/${appointment.id}") },
                                        onDeleteConfirmed = {
                                            navController.popBackStack()
                                            viewModel.deleteAppointment(appointment.id)
                                        },
                                        onBackClick = { navController.popBackStack() }
                                    )
                                }
                            }

                            // CREATE
                            composable("create") {
                                AppointmentFormScreen(
                                    onSave = { appointment ->
                                        viewModel.addAppointment(appointment)
                                        navController.popBackStack()
                                    },
                                    onCancel = { navController.popBackStack() }
                                )
                            }

                            // UPDATE
                            composable("edit/{id}") { backStackEntry ->
                                val id = backStackEntry.arguments?.getString("id")
                                val appointment = id?.let { viewModel.getAppointment(it) }

                                if (appointment != null) {
                                    AppointmentFormScreen(
                                        existingAppointment = appointment,
                                        onSave = { updated ->
                                            if (viewModel.updateAppointment(updated)) {
                                                navController.popBackStack()
                                            }
                                        },
                                        onCancel = { navController.popBackStack() }
                                    )
                                } else {
                                    Column(
                                        modifier = Modifier
                                            .fillMaxSize()
                                            .padding(20.dp),
                                        verticalArrangement = Arrangement.Center
                                    ) {
                                        Text("Appointment not found.")
                                        TextButton(onClick = { navController.popBackStack() }) {
                                            Text("Back to appointments")
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}