package com.example.nailbook.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable

// This connects each role (primary, background, ...) to one of your colors
private val NailColors = lightColorScheme(
    primary = PinkMain,
    onPrimary = PlumDark,
    primaryContainer = PinkSoft,
    onPrimaryContainer = PlumDark,
    background = PinkPaper,
    onBackground = TextDark,
    surface = PinkPaper,
    onSurface = TextDark,
    surfaceVariant = PinkCard,
    onSurfaceVariant = TextSoft,
    surfaceContainerHighest = PinkCard,
    surfaceContainerHigh = PinkDialog,
    outline = PinkBorder
)

@Composable
fun NailBookTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = NailColors,
        content = content
    )
}