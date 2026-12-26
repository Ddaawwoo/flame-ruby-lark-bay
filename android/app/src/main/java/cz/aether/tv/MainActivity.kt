package cz.aether.tv

import android.content.Intent
import android.content.pm.ResolveInfo
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ImageBitmap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.graphics.drawable.toBitmap
import androidx.tv.foundation.lazy.list.TvLazyRow
import androidx.tv.foundation.lazy.list.items
import androidx.tv.material3.ClickableSurfaceDefaults
import androidx.tv.material3.Surface
import androidx.tv.material3.Text

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { Home(loadApps()) }
    }

    private fun loadApps(): List<TvApp> {
        val intent = Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LEANBACK_LAUNCHER)
        return packageManager.queryIntentActivities(intent, 0)
            .sortedBy { it.loadLabel(packageManager).toString().lowercase() }
            .map { info ->
                TvApp(
                    label = info.loadLabel(packageManager).toString(),
                    icon = info.loadIcon(packageManager).toBitmap(128, 128).asImageBitmap(),
                    launch = { startActivity(launchIntent(info)) },
                )
            }
    }

    private fun launchIntent(info: ResolveInfo): Intent {
        return Intent(Intent.ACTION_MAIN).apply {
            addCategory(Intent.CATEGORY_LEANBACK_LAUNCHER)
            setClassName(info.activityInfo.packageName, info.activityInfo.name)
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
    }
}

private val Bg = Color(0xFF050506)
private val Tile = Color(0xFF1C1C1E)
private val Fg = Color(0xFFF5F5F7)
private val Muted = Color(0xFF8E8E93)

@Composable
private fun Home(apps: List<TvApp>) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(Bg)
            .padding(horizontal = 48.dp, vertical = 36.dp),
    ) {
        Column {
            Text("Aether", color = Fg, fontSize = 40.sp)
            Spacer(Modifier.height(8.dp))
            Text("Šipkami vyber aplikaci, OK ji spustí", color = Muted, fontSize = 16.sp)
            Spacer(Modifier.height(28.dp))
            if (apps.isEmpty()) {
                Text("Žádné TV aplikace.", color = Muted)
            } else {
                Text("Aplikace", color = Muted, fontSize = 14.sp)
                Spacer(Modifier.height(12.dp))
                TvLazyRow(
                    horizontalArrangement = Arrangement.spacedBy(16.dp),
                    contentPadding = PaddingValues(vertical = 12.dp, horizontal = 4.dp),
                ) {
                    items(apps, key = { it.label }) { app -> AppTile(app) }
                }
            }
        }
    }
}

@Composable
private fun AppTile(app: TvApp) {
    Column {
        Surface(
            onClick = app.launch,
            modifier = Modifier.size(140.dp),
            colors = ClickableSurfaceDefaults.colors(
                containerColor = Tile,
                focusedContainerColor = Color(0xFF2C2C2E),
                contentColor = Fg,
                focusedContentColor = Fg,
            ),
            scale = ClickableSurfaceDefaults.scale(focusedScale = 1.08f),
        ) {
            Image(
                bitmap = app.icon,
                contentDescription = app.label,
                modifier = Modifier
                    .padding(28.dp)
                    .size(84.dp),
            )
        }
        Spacer(Modifier.height(8.dp))
        Text(app.label, color = Muted, fontSize = 14.sp, maxLines = 1)
    }
}

private data class TvApp(
    val label: String,
    val icon: ImageBitmap,
    val launch: () -> Unit,
)
