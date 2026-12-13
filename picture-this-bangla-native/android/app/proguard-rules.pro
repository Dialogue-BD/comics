# Keep kotlinx.serialization & Coil & Media3 classes
-keepattributes *Annotation*, Signature, InnerClasses, EnclosingMethod
-keepclassmembers class kotlinx.serialization.json.** { *** Companion; }
-keepclasseswithmembers class kotlinx.serialization.json.** { kotlinx.serialization.KSerializer serializer(...); }
-keep,includedescriptorclasses class com.bhalobhashay.kothacards.data.**$$serializer { *; }
-keepclassmembers class com.bhalobhashay.kothacards.data.** { *** Companion; }
