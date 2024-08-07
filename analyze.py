import cv2
import numpy as np

def find_ball(frame, lower_color, upper_color):
    # Convert the frame to HSV color space
    hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
    
    # Create a mask for the color of the ball
    mask = cv2.inRange(hsv, lower_color, upper_color)
    
    # Find contours in the mask
    contours, _ = cv2.findContours(mask, cv2.RETR_TREE, cv2.CHAIN_APPROX_SIMPLE)
    
    if contours:
        # Find the largest contour
        largest_contour = max(contours, key=cv2.contourArea)
        
        # Get the coordinates of the ball
        (x, y), radius = cv2.minEnclosingCircle(largest_contour)
        center = (int(x), int(y))
        radius = int(radius)
        
        if radius > 5:  # Filter out small contours that may not be the ball
            return center, radius
    return None, None

def process_video(video_path, lower_color, upper_color):
    cap = cv2.VideoCapture(video_path)
    
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
        
        center, radius = find_ball(frame, lower_color, upper_color)
        
        if center:
            print(f"Ball found at coordinates: {center}")
            # Optionally draw the ball on the frame for visualization
            cv2.circle(frame, center, radius, (0, 255, 0), 2)
            cv2.circle(frame, center, 5, (0, 0, 255), -1)

        else:
            print("Ball not found")
        
        cv2.imshow('Frame', frame)
        
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
    
    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    video_path = 'testVideos/0001.mp4'
    
    # Define the lower and upper bounds of the ball color in HSV space
    # Here we are assuming a red ball, adjust the values as needed
    lower_red = np.array([0, 100, 100])
    upper_red = np.array([10, 255, 255])
    
    process_video(video_path, lower_red, upper_red)