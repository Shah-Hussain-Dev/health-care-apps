import {
    Alert,
    PermissionsAndroid,
    Platform,
} from "react-native";
import ReactNativeBlobUtil from 'rn-fetch-blob';
import moment from "moment";
import {showNotification} from "utils/toastNotification/notifications";


export const checkPermissionAndDownloadReport = async (
    fileUrl: string,
    username: string,
    reportName: string
) => {
    const version = Number(Platform.Version);

    if (Platform.OS === "ios") {
        downloadFile(fileUrl, username, reportName);
    } else {
        const permission = PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE;

        if (version < 30) {
            // For devices below Android 11
            const hasPermission = await PermissionsAndroid.check(permission);

            if (hasPermission) {
                downloadFile(fileUrl, username, reportName);
                showNotification("success", "Success", "File Downloaded Successfully");
            } else {
                const status = await PermissionsAndroid.request(permission, {
                    title: "Storage Permission Required",
                    message:
                        "Application needs access to your storage to download files",
                    buttonPositive: "OK",
                });

                if (status === PermissionsAndroid.RESULTS.GRANTED) {
                    downloadFile(fileUrl, username, reportName);
                    showNotification("success", "Success", "File Downloaded Successfully");
                } else {
                    Alert.alert("Error", "Storage Permission Not Granted");
                }
            }
        } else {
            // For Android 11+ (Scoped Storage)
            try {
                const granted = await PermissionsAndroid.requestMultiple([
                    PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                    PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
                ]);

                if (
                    granted["android.permission.READ_EXTERNAL_STORAGE"] ===
                    PermissionsAndroid.RESULTS.GRANTED &&
                    granted["android.permission.WRITE_EXTERNAL_STORAGE"] ===
                    PermissionsAndroid.RESULTS.GRANTED
                ) {
                    downloadFile(fileUrl, username, reportName);
                    showNotification("success", "Success", "File Downloaded Successfully");
                } else {
                    downloadFile(fileUrl, username, reportName);
                    showNotification("success", "Success", "File Downloaded Successfully");
                }
            } catch (err) {
                console.warn(err);
                Alert.alert("Error", "Failed to request permission");
            }
        }
    }
};

const downloadFile = (
    fileUrl: string,
    username: string,
    reportName: string
) => {
    const timestamp = moment().format("YYYY-MM-DD-HH-mm");
    const fileName = `${username}-${reportName}-${timestamp}.pdf`;

    const downloadPath =
        Platform.OS === "ios"
            ? ReactNativeBlobUtil.fs.dirs.DocumentDir + "/" + fileName
            : ReactNativeBlobUtil.fs.dirs.DownloadDir + "/" + fileName;

    const android = ReactNativeBlobUtil.android;
    const { config } = ReactNativeBlobUtil;

    const options = {
        fileCache: true,
        appendExt: "pdf",
        addAndroidDownloads: {
            title: fileName,
            description: fileName,
            mime: "application/pdf",
            useDownloadManager: true,
            mediaScannable: true,
            notification: true,
            path: downloadPath,
        },
    };

    config(options)
        .fetch("GET", fileUrl)
        .then((res) => {
            const path = res.path();
            setTimeout(() => {
                try {
                    android.actionViewIntent(path, "application/pdf");
                } catch (err) {
                    showNotification(
                        "error",
                        "Error",
                        "Could not open PDF. Please open it from your downloads folder."
                    );
                }
            }, 1000);
        })
        .catch(() => {
            showNotification("error", "Error", "Download failed. Please try again.");
        });
};
