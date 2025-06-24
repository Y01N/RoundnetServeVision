Roundnet Serve Vision

v1:
Input:
- input video of serve
- frame by frame loading 
- manually click balls center for every frame
- manually give outline of net
- manually tell which frame it hits net
- manually say if serve is good or if its rim or side or miss

Output:
- line estimation of ball's path
- velocity of serve
- entry angle
- exit angle


Action Items:
- Get user input to "front of net" (server starting stance midpoint)
- Get tangent of path line as it crosses out of net area to identify entry and exit angle
- Based on entry angle, split net polygon into thirds and detect "side" pocket
- Get button to indicate when the net has been hit


TODO later:
- automatically find the center of the ball in each frame
- automatically find net and be able to adjust if move
- automatically know if the serve is side or not
- automatically know which frame the ball has hit net based on net tracking
- auto rim detection (idk how maybe with sound maybe with net movement) (maybe hybrid approach where it trys to guess but ultimately user can correct)
- no drop zone detection
- Auto detecting and splitting up serves from a longer video of several serves
- Live version of app that can in live time call a serve bad
- Aggregate stats for several serves or set of serves to do
- height detection and estimating if the serve will be high
- 3d video of balls estimated path
- Pose detection and timing for accuracy of fakes and window of time for receiver to know




## Usage

1. **Install requirements:**  
   Run the first cell to install `ipympl` for interactive matplotlib widgets.

2. **Set up interactive plotting:**  
   Run `%matplotlib widget` in its own cell.

3. **Load your video:**  
   Set the `video_path` variable to your video file.

4. **Select the net area:**  
   Run the cell to select net corners on the first frame, then click "Done".

5. **Track the ball:**  
   Run the cell to step through frames, clicking the ball position and clicking "Next Frame" or "Done" as appropriate.

6. **Process and visualize:**  
   Run the analysis and plotting cells to see the trajectory and velocity.

7. **Export results:**  
   Run the final cell to save the plot and data to the `results` directory.