// Cerro Abajo para Windows: una ventana con el juego adentro. No usa internet.
package main

import (
	"embed"
	"io/fs"
	"log"
	"os"
	"path/filepath"

	"github.com/wailsapp/wails/v2"
	"github.com/wailsapp/wails/v2/pkg/options"
	"github.com/wailsapp/wails/v2/pkg/options/assetserver"
	"github.com/wailsapp/wails/v2/pkg/options/windows"
)

//go:embed all:web
var archivos embed.FS

func main() {
	web, err := fs.Sub(archivos, "web")
	if err != nil {
		log.Fatal(err)
	}
	// En notebooks con dos tarjetas de video, pedir la rápida.
	// Wails borra la variable normal de WebView2; esta la lee el cambio que hace armar.py.
	const v = "CERROABAJO_ARGS"
	os.Setenv(v, os.Getenv(v)+" --force_high_performance_gpu")
	// Carpeta fija: el avance no se pierde aunque se mueva o se cambie de nombre el .exe.
	conf, err := os.UserConfigDir()
	if err != nil {
		log.Fatal(err)
	}
	err = wails.Run(&options.App{
		Title:              "Cerro Abajo",
		Width:              1280,
		Height:             720,
		MinWidth:           800,
		MinHeight:          450,
		Fullscreen:         true,
		BackgroundColour:   options.NewRGB(22, 18, 15),
		AssetServer:        &assetserver.Options{Assets: web},
		SingleInstanceLock: &options.SingleInstanceLock{UniqueId: "cerro-abajo-carreton"},
		Windows: &windows.Options{
			Theme:               windows.Dark,
			DisablePinchZoom:    true,
			WebviewUserDataPath: filepath.Join(conf, "CerroAbajo"),
			Messages: &windows.Messages{
				InstallationRequired: "Falta un componente de Windows (WebView2). Aprieta Aceptar para descargarlo e instalarlo. Demora un poco y no muestra avance.",
				UpdateRequired:       "Hay que actualizar un componente de Windows (WebView2). Aprieta Aceptar para hacerlo. Demora un poco y no muestra avance.",
				MissingRequirements:  "Falta un componente",
				Webview2NotInstalled: "WebView2 no está instalado",
				Error:                "Error",
				FailedToInstall:      "No se pudo instalar WebView2. Prueba de nuevo.",
				DownloadPage:         "El juego necesita WebView2. Aprieta Aceptar para abrir la página de descarga. Versión mínima: ",
				PressOKToInstall:     "Aprieta Aceptar para instalar.",
				ContactAdmin:         "El juego necesita WebView2. Pide a quien administra el equipo que lo instale.",
				InvalidFixedWebview2: "La versión de WebView2 indicada no sirve.",
				WebView2ProcessCrash: "El juego se cerró por un problema de Windows. Ábrelo de nuevo.",
			},
		},
	})
	if err != nil {
		log.Fatal(err)
	}
}
